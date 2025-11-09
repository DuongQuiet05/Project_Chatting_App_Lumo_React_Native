// @/hooks/useChatSocket.ts
import { ChatMessage } from "@/interface/dto/response/chat/chat";
import { getAccessToken } from "@/utils/auth/authStorage";
import { ChatStompBundle, createChatStompClient } from "@/ws/chatSocket";
import { useEffect, useRef, useState } from "react";

export function useChatSocket(
  roomId: number,
  onMessage: (msg: ChatMessage) => void
) {
  const stompRef = useRef<ChatStompBundle | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    (async () => {
      const token = await getAccessToken();
      if (!token) {
        console.warn("No access token for WebSocket");
        return;
      }
      if (!active) return;

      const bundle = createChatStompClient(roomId, token, onMessage);
      stompRef.current = bundle;

      bundle.client.activate();
      setReady(true);
    })();

    return () => {
      active = false;
      if (stompRef.current?.client?.active) {
        stompRef.current.client.deactivate();
      }
      stompRef.current = null;
      setReady(false);
    };
  }, [roomId, onMessage]);

  const send = (content: string) => {
    if (!stompRef.current) {
      console.warn("WS client not initialized");
      return;
    }
    if (!stompRef.current.client.connected) {
      console.warn("WS not connected yet");
      return;
    }
    stompRef.current.sendMessage(content);
  };

  return { send, ready };
}
