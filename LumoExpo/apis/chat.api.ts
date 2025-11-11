import { API_VERSION } from "@/constant/apiConstanst";
import { ApiResponse } from "@/interface/dto/response/apiResponse";
import { PaginatedItems } from "@/interface/dto/response/paginatedItems";
import { axiosInstance } from "./axiosInstance";

// ============= TYPES =============
export type MessageType = "TEXT" | "IMAGE" | "FILE" | "VOICE" | "VIDEO";

export type ChatMessageResponse = {
  id: number;
  roomId: number;
  senderId: number;
  senderDisplayName: string;
  senderAvatarUrl: string | null;
  type: MessageType;
  content: string;
  attachmentUrl: string | null;
  system: boolean;
  deleted: boolean;
  createdAt: string; // ISO string
};

export type SendMessageRequest = {
  roomId: number;
  type: MessageType;
  content: string;
  attachmentUrl?: string;
};

// ============= API FUNCTIONS =============

/**
 * Get messages in a chat room (paginated)
 * Messages are ordered by newest first
 */
export const getMessagesByRoom = async (
  roomId: number,
  page: number = 0,
  size: number = 20
): Promise<ApiResponse<PaginatedItems<ChatMessageResponse>>> => {
  const response = await axiosInstance.get<
    ApiResponse<PaginatedItems<ChatMessageResponse>>
  >(`${API_VERSION}/chat/rooms/${roomId}/messages`, {
    params: {
      page,
      size,
    },
  });

  return response.data;
};

/**
 * Send a message to a chat room
 */
export const sendMessage = async (
  request: SendMessageRequest
): Promise<ApiResponse<ChatMessageResponse>> => {
  const response = await axiosInstance.post<ApiResponse<ChatMessageResponse>>(
    `${API_VERSION}/chat/messages`,
    request
  );

  return response.data;
};
