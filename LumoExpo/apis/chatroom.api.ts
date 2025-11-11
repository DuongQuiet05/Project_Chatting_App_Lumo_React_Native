// src/services/chatRoomService.ts

import { API_VERSION } from "@/constant/apiConstanst";

import { ApiResponse } from "@/interface/dto/response/apiResponse";
import { PaginatedItems } from "@/interface/dto/response/paginatedItems";
import { axiosInstance } from "./axiosInstance";

export type ChatRoomType = "DIRECT" | "GROUP";
export type ChatRoomFilter = "ALL" | "UNREAD" | "GROUP";

// DTO đúng format BE trả về
export type RawChatRoomSummaryResponse = {
  id: number;
  type: ChatRoomType;

  groupName: string | null;

  accountId1: number | null;
  accountId2: number | null;

  accountName1: string | null;
  accountName2: string | null;

  groupAvatar: string | null;
  accountAvatar1: string | null;
  accountAvatar2: string | null;

  lastMessagePreview1: string | null;
  lastMessagePreview2: string | null;

  lastMessageAt: string; // LocalDateTime -> ISO string
  lastMessageAt1: string | null;
  lastMessageAt2: string | null;

  unreadCount1: number;
  unreadCount2: number;

  lastSenderId: number | null;
};

export type ChatRoomListData = PaginatedItems<RawChatRoomSummaryResponse>;
export type ChatRoomListResponse = ApiResponse<ChatRoomListData>;

// === Type UI dùng trong ConversationItem & HomeScreen ===
export type ChatRoomSummaryResponse = {
  id: number;
  type: ChatRoomType;

  name: string;
  avatarUrl: string;

  lastMessagePreview: string;
  lastMessageAt: string;

  unreadCount: number;
};

// Map từ raw DTO BE -> DTO UI cho FE
export function mapRawRoomToUI(
  raw: RawChatRoomSummaryResponse
): ChatRoomSummaryResponse {
  let name: string;
  let avatarUrl: string;

  if (raw.type === "GROUP") {
    name = raw.groupName || "Unnamed group";
    avatarUrl = raw.groupAvatar || "";
  } else {
    // Giả định account1 = current user, account2 = đối phương
    name = raw.accountName2 || "Unknown user";
    avatarUrl = raw.accountAvatar2 || "";
  }

  const lastMessagePreview =
    raw.lastMessagePreview1 && raw.lastMessagePreview1.trim().length > 0
      ? raw.lastMessagePreview1
      : "No messages yet";

  return {
    id: raw.id,
    type: raw.type,
    name,
    avatarUrl,
    lastMessagePreview,
    lastMessageAt: raw.lastMessageAt,
    unreadCount: raw.unreadCount1 ?? 0,
  };
}

// === Gọi API BE ===

export type GetChatRoomsParams = {
  keyword?: string;
  filter?: ChatRoomFilter;
  page?: number;
  size?: number;
};

export async function fetchChatRooms(
  params: GetChatRoomsParams
): Promise<ChatRoomListData> {
  const { keyword, filter = "ALL", page = 0, size = 10 } = params;

  const response = await axiosInstance.get<ChatRoomListResponse>(
    `${API_VERSION}/chat/rooms`,
    {
      params: {
        keyword,
        filter,
        page,
        size,
      },
    }
  );

  const { data } = response;

  if (!data.success || !data.data) {
    throw new Error(data.message || "Failed to fetch chat rooms");
  }

  return data.data;
}
