import { API_VERSION } from "@/constant/apiConstanst";
import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { ApiResponse } from "@/interface/dto/response/apiResponse";
import { PaginatedItems } from "@/interface/dto/response/paginatedItems";
import { AxiosResponse } from "axios";
import { axiosInstance } from "./axiosInstance";

export type FriendsPaginatedResponse = ApiResponse<
  PaginatedItems<AccountResponse>
>;

type GetFriendsParams = {
  page?: number;
  size?: number;
};

type SearchFriendsParams = {
  keyword: string;
  page?: number;
  size?: number;
};

// Lấy danh sách bạn bè bình thường (không search)
export async function getFriends(
  params: GetFriendsParams
): Promise<FriendsPaginatedResponse> {
  const { page = 0, size = 10 } = params;

  const res: AxiosResponse<FriendsPaginatedResponse> = await axiosInstance.get(
    `${API_VERSION}/friendships/friends`,
    {
      params: { page, size },
    }
  );

  return res.data;
}

// Tìm kiếm bạn bè (search)
export async function searchFriends(
  params: SearchFriendsParams
): Promise<FriendsPaginatedResponse> {
  const { keyword, page = 0, size = 10 } = params;

  const res: AxiosResponse<FriendsPaginatedResponse> = await axiosInstance.get(
    `${API_VERSION}/friendships/friends/search`,
    {
      params: { keyword, page, size },
    }
  );

  return res.data;
}
