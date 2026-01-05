import ChatFooter from "@/components/chat/ChatFooter";
import ChatHeader from "@/components/chat/ChatHeader";
import ChatContent from "@/components/chat/content/ChatContent";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWebSocketChat } from "@/hooks/chat/useWebSocketChat";

export default function ChatScreen() {
  const params = useLocalSearchParams<{
    roomId: string;
    name: string;
    avatarUrl: string;
    type: "DIRECT" | "GROUP";
  }>();

  // WebSocket hook for sending messages
  const { sendMessage, isConnected } = useWebSocketChat(params.roomId);

  const handleSendMessage = (content: string) => {
    const success = sendMessage(content);
    if (!success) {
      console.error("[ChatScreen] Failed to send message");
      // TODO: Show error toast to user
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ChatHeader
        name={params.name || "User"}
        avatarUrl={params.avatarUrl}
        roomId={params.roomId}
        type={params.type || "DIRECT"}
      />

      {/* KeyboardAvoidingView giúp che bàn phím và giữ cho footer không bị che mất */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"} // "padding" cho iOS, "height" cho Android
      >
        <View style={{ flex: 1 }}>
          <ChatContent roomId={params.roomId} />
        </View>

        {/* Footer chứa ô nhập tin nhắn */}
        <ChatFooter roomId={params.roomId} onSendMessage={handleSendMessage} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
