import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type ChatHeaderProps = {
  name?: string;
  avatarUrl?: string;
  roomId?: string;
  type?: "DIRECT" | "GROUP";
};

const ChatHeader: React.FC<ChatHeaderProps> = ({
  name = "User",
  avatarUrl = "",
  roomId,
  type = "DIRECT",
}) => {
  const router = useRouter();

  const getInitial = (fullName: string) =>
    fullName.trim().charAt(0).toUpperCase();

  // Kiểm tra có avatar URL hợp lệ không
  const hasAvatar = avatarUrl && avatarUrl.trim() !== "";

  return (
    <View style={styles.container}>
      {/* Nút back */}
      <Pressable onPress={() => router.back()} style={styles.iconButton}>
        <Ionicons name="chevron-back" size={26} color="#2e8a8a" />
      </Pressable>

      {/* Avatar và tên */}
      <View style={styles.profile}>
        {hasAvatar ? (
          <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.avatarText}>{getInitial(name)}</Text>
          </View>
        )}
        <Text style={styles.name}>{name}</Text>
      </View>

      {/* Hành động bên phải */}
      <View style={styles.actions}>
        <Pressable style={styles.iconButton}>
          <Ionicons name="call-outline" size={22} color="#2e8a8a" />
        </Pressable>
        <Pressable style={[styles.iconButton, { marginLeft: 10 }]}>
          <Ionicons name="videocam-outline" size={22} color="#2e8a8a" />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff", // Nền sáng
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#2e8a8a33", // Đường viền nhẹ màu chủ đạo
  },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginLeft: 5,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 8,
  },
  avatarFallback: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "#2e8a8a", // Màu nền cho avatar fallback
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  avatarText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },
  name: {
    color: "#333", // Màu chữ tối cho dễ đọc trên nền sáng
    fontSize: 16,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    padding: 6,
  },
});

export default ChatHeader;
