import { getMessagesByRoom } from "@/apis/chat.api";
import { ChatMessage } from "@/interface/dto/response/chat/chat";
import { useQuery } from "@tanstack/react-query";

export function useChatMessages(roomId: number, page = 0, size = 20) {
  const query = useQuery({
    queryKey: ["chatMessages", roomId, page, size],
    queryFn: () => getMessagesByRoom(roomId, page, size),
  });

  const messages: ChatMessage[] = query.data?.items?.slice().reverse() ?? []; // backend trả DESC, UI hiển thị ASC

  return {
    ...query,
    messages,
    pagination: query.data?.pagination ?? null,
  };
}
