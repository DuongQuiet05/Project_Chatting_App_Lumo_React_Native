// @/ws/chatSocket.ts
import { WS_URL } from "@/constant/baseUrl";
import { ChatMessage } from "@/interface/dto/response/chat/chat";
import { Client, IMessage } from "@stomp/stompjs";

export type OnMessageCallback = (msg: ChatMessage) => void;

export type ChatStompBundle = {
  client: Client;
  sendMessage: (content: string) => void;
};

export function createChatStompClient(
  roomId: number,
  token: string,
  onMessage: OnMessageCallback
): ChatStompBundle {
  const client = new Client({
    brokerURL: WS_URL, // ví dụ: ws://ip:8080/ws-chat/websocket
    reconnectDelay: 5000,
    connectHeaders: {
      Authorization: `Bearer ${token}`,
    },
    debug: (str) => {
      console.log("[STOMP]", str);
    },
  });

  client.onConnect = () => {
    const dest = `/topic/room.${roomId}`;
    console.log("WS connected, subscribe:", dest);

    client.subscribe(dest, (frame: IMessage) => {
      try {
        const body: ChatMessage = JSON.parse(frame.body);
        onMessage(body);
      } catch (e) {
        console.warn("Parse WS message error:", e);
      }
    });
  };

  client.onStompError = (frame) => {
    console.error("STOMP error:", frame.headers["message"]);
  };

  const sendMessage = (content: string) => {
    if (!client.connected) {
      console.warn("WS not connected");
      return;
    }

    const payload = {
      roomId,
      content,
      type: "TEXT",
      attachmentUrl: null,
    };

    client.publish({
      destination: "/app/chat.send",
      body: JSON.stringify(payload),
    });
  };

  return { client, sendMessage };
}
