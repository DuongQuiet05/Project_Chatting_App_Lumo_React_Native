// src/hooks/friendship.hooks.ts
import {
  FriendsPaginatedResponse,
  getFriends,
  searchFriends,
} from "@/apis/friendship.api";
import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { ApiResponse } from "@/interface/dto/response/apiResponse";
import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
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
