import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import {
  Keyboard,
  Pressable,
  StyleSheet,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";

interface ChatFooterProps {
  roomId: string;
  onSendMessage?: (content: string) => void;
}

const ChatFooter: React.FC<ChatFooterProps> = ({ roomId, onSendMessage }) => {
  const [text, setText] = useState("");

  const handleChangeText = (value: string) => {
    setText(value);
  };

  const handleSend = () => {
    if (!text.trim()) return;
    
    // Call parent callback if provided
    if (onSendMessage) {
      onSendMessage(text.trim());
    } else {
      console.log("Send message:", text);
    }
    
    // Clear input
    setText("");
  };

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      {/* Bọc tất cả phần tử con vào một View */}
      <View style={styles.container}>
        {/* Các action bên trái */}
        <View style={styles.leftActions}>
          <Pressable style={styles.iconButton}>
            <Ionicons name="add" size={22} color="#2e8a8a" />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Ionicons name="camera-outline" size={22} color="#2e8a8a" />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Ionicons name="image-outline" size={22} color="#2e8a8a" />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Ionicons name="mic-outline" size={22} color="#2e8a8a" />
          </Pressable>
        </View>

        {/* Ô nhập tin nhắn dạng pill + emoji */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Aa"
            placeholderTextColor="#aaa"
            value={text}
            onChangeText={handleChangeText}
            multiline // Cho phép xuống dòng
            numberOfLines={4} // Tối đa 4 dòng
            textAlignVertical="top" // Đảm bảo nội dung bắt đầu từ trên
          />
          <Pressable style={styles.emojiButton}>
            <Ionicons name="happy-outline" size={20} color="#2e8a8a" />
          </Pressable>
        </View>

        {/* Nút like bên phải */}
        <Pressable style={styles.iconButton} onPress={handleSend}>
          <Ionicons name="thumbs-up" size={22} color="#2e8a8a" />
        </Pressable>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: "#fff",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e0e0e0",
  },
  leftActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    borderRadius: 999,
    marginHorizontal: 6,
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 6,
    paddingRight: 8,
    color: "#222",
  },
  emojiButton: {
    paddingLeft: 4,
    paddingVertical: 4,
  },
});

export default ChatFooter;
