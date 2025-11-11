import {
  ChatRoomFilter,
  ChatRoomListData,
  ChatRoomSummaryResponse,
  fetchChatRooms,
  mapRawRoomToUI,
} from "@/apis/chatroom.api";
import { useInfiniteQuery } from "@tanstack/react-query";

const CHAT_ROOMS_QUERY_KEY = "chat-rooms";

export type UseChatRoomsParams = {
  keyword?: string;
  filter?: ChatRoomFilter;
  pageSize?: number;
};

export function useChatRooms({
  keyword = "",
  filter = "ALL",
  pageSize = 10,
}: UseChatRoomsParams) {
  const query = useInfiniteQuery<ChatRoomListData>({
    queryKey: [CHAT_ROOMS_QUERY_KEY, { keyword, filter, pageSize }],
    queryFn: ({ pageParam }) =>
      fetchChatRooms({
        keyword,
        filter,
        page: pageParam as number,
        size: pageSize,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const { currentPage, totalPages } = lastPage.pagination;
      const nextPage = currentPage + 1;
      return nextPage < totalPages ? nextPage : undefined;
    },
  });

  const chatRooms: ChatRoomSummaryResponse[] =
    query.data?.pages.flatMap((page) =>
      page.items.map((raw) => mapRawRoomToUI(raw))
    ) ?? [];

  return {
    chatRooms,
    isLoading: query.isLoading,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
}
