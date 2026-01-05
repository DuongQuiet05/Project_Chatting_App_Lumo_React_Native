import {
  ChatMessageResponse,
  getMessagesByRoom,
  sendMessage,
  SendMessageRequest,
} from "@/apis/chat.api";
import { PaginatedItems } from "@/interface/dto/response/paginatedItems";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect } from "react";

/**
 * Hook để fetch messages của một chat room với infinite scroll
 * @param roomId - ID của chat room
 * @param pageSize - Số lượng messages mỗi trang (default: 20)
 */
export function useChatMessages(roomId: number | null, pageSize: number = 20) {
  const query = useInfiniteQuery({
    queryKey: ["chatMessages", roomId, { pageSize }],
    enabled: !!roomId, // Chỉ fetch khi có roomId
    initialPageParam: 0,
    queryFn: async ({ pageParam }: { pageParam: number }) => {
      if (!roomId) {
        throw new Error("Room ID is required");
      }

      // getMessagesByRoom trả về ApiResponse, cần unwrap data
      const response = await getMessagesByRoom(roomId, pageParam, pageSize);
      return response.data!; // Lấy data từ ApiResponse
    },
    getNextPageParam: (lastPage: PaginatedItems<ChatMessageResponse>) => {
      // Xử lý phân trang: nếu còn trang kế tiếp, trả về page tiếp theo
      if (
        lastPage.pagination.currentPage + 1 <
        lastPage.pagination.totalPages
      ) {
        return lastPage.pagination.currentPage + 1;
      }
      return undefined;
    },
    staleTime: 1000 * 30, // Cache 30 seconds
    gcTime: 1000 * 60 * 5, // Garbage collect after 5 minutes
  });

  // Flatten tất cả pages thành một mảng messages
  const messages = query.data?.pages?.flatMap((page) => page.items) ?? [];

  // Log for debugging
  useEffect(() => {
    console.log("[useChatMessages] Query status:", {
      isLoading: query.isLoading,
      isError: query.isError,
      error: query.error,
      errorMessage: query.error?.message,
      errorResponse: query.error?.response?.data,
      pagesCount: query.data?.pages?.length,
      messagesCount: messages.length,
    });
    
    if (query.isError && query.error) {
      console.error("[useChatMessages] Full error:", query.error);
      console.error("[useChatMessages] Error response:", query.error?.response);
    }
  }, [query.isLoading, query.isError, query.error, query.data?.pages?.length, messages.length]);

  return {
    messages, // Mảng tất cả messages đã flatten
    isLoading: query.isLoading,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
    error: query.error,
  };
}

/**
 * Hook để gửi tin nhắn
 * Tự động invalidate query để refresh danh sách messages
 */
export function useSendMessage() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (request: SendMessageRequest) => {
      const response = await sendMessage(request);
      return response.data!; // Unwrap ApiResponse
    },
    onSuccess: (data, variables) => {
      // Invalidate messages query để refetch
      queryClient.invalidateQueries({
        queryKey: ["chatMessages", variables.roomId],
      });

      // Cũng có thể invalidate chat rooms để update lastMessage
      queryClient.invalidateQueries({
        queryKey: ["chatRooms"],
      });
    },
  });

  return {
    sendMessage: mutation.mutate,
    sendMessageAsync: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
  };
}
