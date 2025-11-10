// src/hooks/friendship.hooks.ts
import {
  acceptFriendRequest,
  FriendRequestItemResponse,
  FriendRequestsPaginatedResponse,
  FriendsPaginatedResponse,
  getFriendRequests,
  getFriends,
  rejectFriendRequest,
  searchFriends,
  sendFriendRequest,
  SendFriendRequestPayload,
} from "@/apis/friendship.api";
import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { ApiResponse } from "@/interface/dto/response/apiResponse";
import {
  InfiniteData,
  useInfiniteQuery,
  useMutation,
} from "@tanstack/react-query";
import { AxiosError } from "axios";

type FriendsError = AxiosError<ApiResponse<null>>;

type UseFriendsListOptions = {
  keyword?: string;
  pageSize?: number;
};

export function useFriendsList(options?: UseFriendsListOptions) {
  const { keyword, pageSize = 10 } = options || {};

  const query = useInfiniteQuery<
    FriendsPaginatedResponse, // từng page
    FriendsError, // lỗi
    InfiniteData<FriendsPaginatedResponse>, // kiểu data chính (infinite)
    [string, { keyword?: string; pageSize: number }], // queryKey
    number // pageParam
  >({
    queryKey: ["friends", { keyword, pageSize }],
    initialPageParam: 0,
    queryFn: ({ pageParam }) => {
      const page = pageParam ?? 0;

      // Có keyword -> dùng API search
      if (keyword && keyword.trim().length > 0) {
        return searchFriends({
          keyword: keyword.trim(),
          page,
          size: pageSize,
        });
      }

      // Không có keyword -> lấy danh sách bạn bè bình thường
      return getFriends({
        page,
        size: pageSize,
      });
    },
    getNextPageParam: (lastPage) => {
      const pagination = lastPage.data?.pagination;

      if (!pagination) return undefined;

      const nextPage = pagination.currentPage + 1;
      if (nextPage >= pagination.totalPages) {
        return undefined; // hết trang
      }

      return nextPage;
    },
  });

  // Gộp tất cả page thành 1 mảng friends phẳng
  const friends: AccountResponse[] =
    query.data?.pages.flatMap((page) => page.data?.items ?? []) ?? [];

  const latestPagination =
    query.data?.pages[(query.data?.pages.length ?? 1) - 1]?.data?.pagination;

  return {
    ...query,
    friends,
    pagination: latestPagination,
  };
}

type SendFriendRequestError = AxiosError<ApiResponse<null>>;

export function useSendFriendRequest() {
  const mutation = useMutation<
    ApiResponse<string>, // data trả về
    SendFriendRequestError, // lỗi
    SendFriendRequestPayload // payload
  >({
    mutationFn: (payload) => sendFriendRequest(payload),
  });

  return {
    sendFriendRequest: mutation.mutateAsync,
    isPending: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
  };
}

type FriendRequestsError = AxiosError<ApiResponse<null>>;

type UseFriendRequestsOptions = {
  pageSize?: number;
};

export function useFriendRequests(options?: UseFriendRequestsOptions) {
  const { pageSize = 10 } = options || {};

  const query = useInfiniteQuery<
    FriendRequestsPaginatedResponse,
    FriendRequestsError,
    InfiniteData<FriendRequestsPaginatedResponse>,
    [string, { pageSize: number }],
    number
  >({
    queryKey: ["friend-requests", { pageSize }],
    initialPageParam: 0,
    queryFn: ({ pageParam }) => {
      const page = pageParam ?? 0;
      return getFriendRequests({
        page,
        size: pageSize,
      });
    },
    getNextPageParam: (lastPage) => {
      const pagination = lastPage.data?.pagination;
      if (!pagination) return undefined;

      const nextPage = pagination.currentPage + 1;
      if (nextPage >= pagination.totalPages) return undefined;

      return nextPage;
    },
  });

  const friendRequests: FriendRequestItemResponse[] =
    query.data?.pages.flatMap((page) => page.data?.items ?? []) ?? [];

  const pagesLength = query.data?.pages.length ?? 0;
  const latestPagination =
    pagesLength > 0
      ? query.data?.pages[pagesLength - 1]?.data?.pagination
      : undefined;

  return {
    ...query,
    friendRequests,
    pagination: latestPagination,
  };
}

export function useAcceptFriendRequest() {
  return useMutation({
    mutationFn: (id: number) => acceptFriendRequest(id),
  });
}

export function useRejectFriendRequest() {
  return useMutation({
    mutationFn: (id: number) => rejectFriendRequest(id),
  });
}
