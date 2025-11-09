import { ApiResponse } from "@/interface/dto/response/apiResponse";
import {
  ChatMessage,
  ChatRoomSummary,
} from "@/interface/dto/response/chat/chat";
import { PaginatedItems } from "@/interface/dto/response/paginatedItems";
import { axiosInstance } from "./axiosInstance";

export async function getChatRooms(
  page = 0,
  size = 20
): Promise<PaginatedItems<ChatRoomSummary>> {
  const res = await axiosInstance.get<
    ApiResponse<PaginatedItems<ChatRoomSummary>>
  >("/chat/rooms", {
    params: { page, size },
  });

  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.message || "Failed to load chat rooms");
  }

  return res.data.data;
}

export async function getMessagesByRoom(
  roomId: number,
  page = 0,
  size = 20
): Promise<PaginatedItems<ChatMessage>> {
  const res = await axiosInstance.get<ApiResponse<PaginatedItems<ChatMessage>>>(
    `/chat/rooms/${roomId}/messages`,
    {
      params: { page, size },
    }
  );

  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.message || "Failed to load messages");
  }

  return res.data.data;
}

export async function createDirectRoom(
  targetAccountId: number
): Promise<ChatRoomSummary> {
  const res = await axiosInstance.post<ApiResponse<ChatRoomSummary>>(
    "/chat/rooms/direct",
    { targetAccountId }
  );
  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.message || "Failed to create/get direct room");
  }
  return res.data.data;
}
