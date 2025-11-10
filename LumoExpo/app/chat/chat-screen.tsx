import ChatContent from "@/components/chat/ChatContent";
import ChatFooter from "@/components/chat/ChatFooter";
import ChatHeader from "@/components/chat/ChatHeader";
import React from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ChatScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ChatHeader />

      {/* KeyboardAvoidingView giúp che bàn phím và giữ cho footer không bị che mất */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"} // "padding" cho iOS, "height" cho Android
      >
        <View style={{ flex: 1 }}>
          <ChatContent></ChatContent>
        </View>

        {/* Footer chứa ô nhập tin nhắn */}
        <ChatFooter />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
