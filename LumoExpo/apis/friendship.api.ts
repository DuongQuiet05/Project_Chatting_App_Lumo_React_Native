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

// ==================== SUGGESTIONS PART ====================

export type FriendSuggestionsPaginatedResponse = ApiResponse<
  PaginatedItems<AccountResponse>
>;

type GetFriendSuggestionsParams = {
  page?: number;
  size?: number;
};

type SearchFriendSuggestionsParams = {
  keyword: string;
  page?: number;
  size?: number;
};

// Lấy danh sách gợi ý kết bạn (không search)
export async function getFriendSuggestions(
  params: GetFriendSuggestionsParams
): Promise<FriendSuggestionsPaginatedResponse> {
  const { page = 0, size = 10 } = params;

  const res: AxiosResponse<FriendSuggestionsPaginatedResponse> =
    await axiosInstance.get(`${API_VERSION}/friendships/suggestions`, {
      params: { page, size },
    });

  return res.data;
}

// Tìm kiếm trong danh sách gợi ý kết bạn
export async function searchFriendSuggestions(
  params: SearchFriendSuggestionsParams
): Promise<FriendSuggestionsPaginatedResponse> {
  const { keyword, page = 0, size = 10 } = params;

  const res: AxiosResponse<FriendSuggestionsPaginatedResponse> =
    await axiosInstance.get(`${API_VERSION}/friendships/suggestions/search`, {
      params: { keyword, page, size },
    });

  return res.data;
}

// ================== SEND FRIEND REQUEST ==================

export type SendFriendRequestPayload = {
  receiverAccountId: number;
};

export type SendFriendRequestResponse = ApiResponse<string>;

export async function sendFriendRequest(
  payload: SendFriendRequestPayload
): Promise<SendFriendRequestResponse> {
  const res: AxiosResponse<SendFriendRequestResponse> =
    await axiosInstance.post(
      `${API_VERSION}/friendships/send-friend-request`,
      payload
    );

  return res.data;
}

// ==== FRIEND REQUESTS (LIST / ACCEPT / REJECT) ====

// ===== FRIEND REQUEST ITEM (match backend) =====
export type FriendRequestItemResponse = {
  senderId: number;
  senderDisplayName: string;
  senderFullName: string;
  senderAvatarUrl?: string | null;
  senderBio?: string | null;
  requestedAt: string; // ISO datetime string
};

export type FriendRequestsPaginatedResponse = ApiResponse<
  PaginatedItems<FriendRequestItemResponse>
>;

type GetFriendRequestsParams = {
  page?: number;
  size?: number;
};

export async function getFriendRequests(
  params: GetFriendRequestsParams
): Promise<FriendRequestsPaginatedResponse> {
  const { page = 0, size = 10 } = params;

  const res: AxiosResponse<FriendRequestsPaginatedResponse> =
    await axiosInstance.get(`${API_VERSION}/friendships/friend-requests`, {
      params: { page, size },
    });

  return res.data;
}

export async function acceptFriendRequest(senderId: number) {
  const res: AxiosResponse<ApiResponse<string>> = await axiosInstance.post(
    `${API_VERSION}/friendships/accept-friend-request`,
    { senderId }
  );
  return res.data;
}

export async function rejectFriendRequest(senderId: number) {
  const res: AxiosResponse<ApiResponse<string>> = await axiosInstance.post(
    `${API_VERSION}/friendships/reject-friend-request`,
    { senderId }
  );
  return res.data;
}
