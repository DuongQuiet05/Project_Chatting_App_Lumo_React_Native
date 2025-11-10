// src/hooks/friendSuggestions.hooks.ts
import {
  FriendSuggestionsPaginatedResponse,
  getFriendSuggestions,
  searchFriendSuggestions,
} from "@/apis/friendship.api";
import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { ApiResponse } from "@/interface/dto/response/apiResponse";
import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";

type FriendSuggestionsError = AxiosError<ApiResponse<null>>;

type UseFriendSuggestionsOptions = {
  keyword?: string;
  pageSize?: number;
  enabled?: boolean;
};

export function useFriendSuggestions(options?: UseFriendSuggestionsOptions) {
  const { keyword, pageSize = 10, enabled = true } = options || {};

  const query = useInfiniteQuery<
    FriendSuggestionsPaginatedResponse, // data của từng page
    FriendSuggestionsError, // lỗi
    InfiniteData<FriendSuggestionsPaginatedResponse>, // data tổng (infinite)
    [string, { keyword?: string; pageSize: number }], // queryKey
    number // pageParam
  >({
    queryKey: ["friend-suggestions", { keyword, pageSize }],
    enabled,
    initialPageParam: 0,
    queryFn: ({ pageParam }) => {
      const page = pageParam ?? 0;

      // Có keyword -> gọi API search gợi ý
      if (keyword && keyword.trim().length > 0) {
        return searchFriendSuggestions({
          keyword: keyword.trim(),
          page,
          size: pageSize,
        });
      }

      // Không có keyword -> gọi API gợi ý bình thường
      return getFriendSuggestions({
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

  // Gộp tất cả page thành 1 mảng suggestions phẳng
  const suggestions: AccountResponse[] =
    query.data?.pages.flatMap((page) => page.data?.items ?? []) ?? [];

  const pagesLength = query.data?.pages.length ?? 0;
  const latestPagination =
    pagesLength > 0
      ? query.data?.pages[pagesLength - 1]?.data?.pagination
      : undefined;

  return {
    ...query,
    suggestions,
    pagination: latestPagination,
  };
}
