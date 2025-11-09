export type ChatRoomType = "DIRECT" | "GROUP";

export type MessageType = "TEXT" | "IMAGE" | "VIDEO" | "FILE" | "SYSTEM";

export type ChatRoomSummary = {
  id: number;
  type: ChatRoomType;
  name: string | null;
  avatarUrl: string | null;
  lastMessagePreview: string | null;
  lastMessageAt: string | null;
  unreadCount: number;
};

export type ChatMessage = {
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
  createdAt: string; // LocalDateTime từ BE trả về
};
