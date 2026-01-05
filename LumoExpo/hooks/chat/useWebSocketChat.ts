import { ChatMessageResponse } from "@/apis/chat.api";
import { createChatStompClient, ChatStompBundle } from "@/ws/chatSocket";
import { useCallback, useEffect, useRef, useState } from "react";
import { getAccessToken } from "@/utils/auth/authStorage";

/**
 * Custom hook để quản lý WebSocket chat connection
 * @param roomId - ID của chat room
 * @returns WebSocket state và functions
 */
export function useWebSocketChat(roomId: string | null) {
  const [messages, setMessages] = useState<ChatMessageResponse[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const clientRef = useRef<ChatStompBundle | null>(null);

  // Connect to WebSocket
  useEffect(() => {
    if (!roomId) return;

    const connectWebSocket = async () => {
      try {
        setIsConnecting(true);

        // Get token from AsyncStorage using authStorage utility
        const token = await getAccessToken();
        if (!token) {
          console.warn("[WebSocket] No access token found");
          setIsConnecting(false);
          return;
        }

        console.log(`[WebSocket] Connecting to room ${roomId}...`);

        // Create WebSocket client
        const bundle = createChatStompClient(
          Number(roomId),
          token,
          (msg: ChatMessageResponse) => {
            console.log("[WebSocket] Received message:", msg.id);
            // Add new message to state
            setMessages((prev) => {
              // Deduplicate - check if message already exists
              if (prev.some((m) => m.id === msg.id)) {
                return prev;
              }
              return [msg, ...prev];
            });
          }
        );

        // Setup connection callbacks
        bundle.client.onConnect = () => {
          console.log("[WebSocket] Connected successfully");
          setIsConnected(true);
          setIsConnecting(false);
        };

        bundle.client.onDisconnect = () => {
          console.log("[WebSocket] Disconnected");
          setIsConnected(false);
          setIsConnecting(false);
        };

        bundle.client.onStompError = (frame) => {
          console.error("[WebSocket] STOMP error:", frame.headers.message);
          setIsConnecting(false);
        };

        // Activate connection
        bundle.client.activate();
        clientRef.current = bundle;
      } catch (error) {
        console.error("[WebSocket] Connection error:", error);
        setIsConnecting(false);
      }
    };

    connectWebSocket();

    // Cleanup on unmount
    return () => {
      if (clientRef.current) {
        console.log("[WebSocket] Disconnecting...");
        clientRef.current.client.deactivate();
        clientRef.current = null;
      }
    };
  }, [roomId]);

  // Send message function
  const sendMessage = useCallback(
    (content: string) => {
      if (!clientRef.current) {
        console.warn("[WebSocket] Client not connected");
        return false;
      }

      if (!isConnected) {
        console.warn("[WebSocket] Not connected, cannot send message");
        return false;
      }

      try {
        console.log("[WebSocket] Sending message:", content);
        clientRef.current.sendMessage(content);
        return true;
      } catch (error) {
        console.error("[WebSocket] Send message error:", error);
        return false;
      }
    },
    [isConnected]
  );

  // Add message to local state (for optimistic UI)
  const addOptimisticMessage = useCallback((msg: ChatMessageResponse) => {
    setMessages((prev) => [msg, ...prev]);
  }, []);

  // Clear messages
  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isConnected,
    isConnecting,
    sendMessage,
    addOptimisticMessage,
    clearMessages,
  };
}
