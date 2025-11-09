import { useMeProfile } from "@/hooks/account/useMeProfile";
import { useChatMessages } from "@/hooks/chat/useChatMessages";
import { useChatSocket } from "@/hooks/chat/useChatSocket";
import { ChatMessage } from "@/interface/dto/response/chat/chat";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type ChatScreenProps = {
  roomId: number;
};

export const ChatScreen: React.FC<ChatScreenProps> = ({ roomId }) => {
  const { data: me, isLoading: loadingMe, isError: errorMe } = useMeProfile();
  const {
    messages: initialMessages,
    isLoading: loadingMessages,
    isError: errorMessages,
    refetch,
  } = useChatMessages(roomId);

  const [mergedMessages, setMergedMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");

  // sync messages từ query vào state local (chỉ khi query thay đổi)
  useEffect(() => {
    setMergedMessages(initialMessages);
  }, [initialMessages]);

  // hook WS – mỗi lần nhận tin mới thì push vào cuối
  const { send, ready: wsReady } = useChatSocket(roomId, (msg) => {
    setMergedMessages((prev) => [...prev, msg]);
  });

  const isLoadingAll = loadingMe || loadingMessages;
  const isErrorAll = errorMe || errorMessages;

  const currentUserId = useMemo(() => me?.id ?? null, [me]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    send(trimmed);
    setInput("");
  };

  if (isLoadingAll) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.centerText}>Đang load chat...</Text>
      </View>
    );
  }

  if (isErrorAll || !me) {
    return (
      <View style={styles.center}>
        <Text style={[styles.centerText, { color: "red" }]}>
          Có lỗi khi tải dữ liệu
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
          <Text style={{ color: "#fff" }}>Thử lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }: { item: ChatMessage }) => {
    const isMe = item.senderId === currentUserId;

    return (
      <View
        style={[
          styles.messageContainer,
          isMe ? styles.messageRight : styles.messageLeft,
        ]}
      >
        {!isMe && (
          <Text style={styles.senderName}>{item.senderDisplayName}</Text>
        )}
        <View
          style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}
        >
          <Text style={styles.messageText}>{item.content}</Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: "padding", android: undefined })}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Room #{roomId}</Text>
        <Text style={styles.headerSubtitle}>
          {wsReady ? "Online" : "Đang kết nối..."}
        </Text>
      </View>

      <View style={styles.messagesWrapper}>
        <FlatList
          data={mergedMessages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 12 }}
        />
      </View>

      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Nhập tin nhắn..."
          placeholderTextColor="#9CA3AF"
        />
        <TouchableOpacity
          style={[styles.sendButton, !wsReady && { opacity: 0.5 }]}
          onPress={handleSend}
          disabled={!wsReady}
        >
          <Text style={styles.sendText}>Gửi</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#111827",
    backgroundColor: "#020617",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  headerSubtitle: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 2,
  },
  messagesWrapper: {
    flex: 1,
  },
  center: {
    flex: 1,
    backgroundColor: "#020617",
    alignItems: "center",
    justifyContent: "center",
  },
  centerText: {
    color: "#fff",
    marginTop: 8,
  },
  retryButton: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#22c55e",
    borderRadius: 999,
  },
  messageContainer: {
    marginVertical: 4,
    maxWidth: "80%",
  },
  messageLeft: {
    alignSelf: "flex-start",
  },
  messageRight: {
    alignSelf: "flex-end",
  },
  senderName: {
    color: "#9CA3AF",
    fontSize: 11,
    marginBottom: 2,
  },
  bubble: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  bubbleMe: {
    backgroundColor: "#22c55e",
    borderBottomRightRadius: 4,
  },
  bubbleOther: {
    backgroundColor: "#1f2937",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    color: "#fff",
    fontSize: 14,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: "#111827",
    backgroundColor: "#020617",
  },
  input: {
    flex: 1,
    backgroundColor: "#020617",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#1f2937",
    paddingHorizontal: 14,
    paddingVertical: 8,
    color: "#fff",
    marginRight: 8,
  },
  sendButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#22c55e",
  },
  sendText: {
    color: "#fff",
    fontWeight: "600",
  },
});
