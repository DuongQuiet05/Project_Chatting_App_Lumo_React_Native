import { ChatRoomSummaryResponse } from "@/apis/chatroom.api";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { formatRelativeTime } from "@/utils/formatRelativeTime";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ConversationItem: React.FC<{
  item: ChatRoomSummaryResponse;
  onPress: () => void;
}> = ({ item, onPress }) => {
  const name = item.name || "User";
  const shortMessage =
    item.lastMessagePreview && item.lastMessagePreview.length > 48
      ? item.lastMessagePreview.slice(0, 48).trim() + "..."
      : item.lastMessagePreview || "No messages yet";
  const timeText = formatRelativeTime(item.lastMessageAt);
  const hasUnread = item.unreadCount > 0;

  // Kiểm tra có avatar URL không
  const hasAvatar = item.avatarUrl && item.avatarUrl.trim() !== "";

  return (
    <TouchableOpacity style={styles.chatCard} onPress={onPress}>
      <View style={styles.avatarWrapper}>
        {hasAvatar ? (
          <Image source={{ uri: item.avatarUrl }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        {hasUnread && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadBadgeText}>
              {item.unreadCount > 9 ? "9+" : item.unreadCount}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.chatInfo}>
        <View style={styles.chatTopRow}>
          <Text style={styles.chatName} numberOfLines={1}>
            {name}
          </Text>
          {timeText ? <Text style={styles.chatTime}>{timeText}</Text> : null}
        </View>

        <View style={styles.chatBottomRow}>
          <Text
            style={[styles.chatMessage, hasUnread && styles.chatMessageUnread]}
            numberOfLines={1}
          >
            {shortMessage}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chatCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  avatarWrapper: {
    marginRight: 12,
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  unreadBadge: {
    position: "absolute",
    right: -2,
    top: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  unreadBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  chatInfo: {
    flex: 1,
  },
  chatTopRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  chatName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  chatTime: {
    fontSize: 11,
    color: COLORS.mutedText,
    marginLeft: 6,
  },
  chatBottomRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  chatMessage: {
    flex: 1,
    fontSize: 13,
    color: COLORS.mutedText,
  },
  chatMessageUnread: {
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
});

export default ConversationItem;
