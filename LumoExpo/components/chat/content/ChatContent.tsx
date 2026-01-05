import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useWebSocketChat } from "@/hooks/chat/useWebSocketChat";
import { ChatMessageResponse } from "@/apis/chat.api";
import { useChatMessages } from "@/hooks/chat/chat.hooks";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ============= TYPES =============
type MessageStatus = "sending" | "sent" | "delivered" | "read";

type Message = {
  id: string;
  text: string;
  timestamp: Date;
  sender: "me" | "other";
  status?: MessageStatus;
  senderName?: string;
  senderAvatar?: string;
  reaction?: string; // Emoji reaction
};

type PopoverType = "reaction" | "menu" | null;

type PopoverState = {
  visible: boolean;
  type: PopoverType;
  messageId: string | null;
  position: { x: number; y: number };
};

// ============= MOCK DATA =============
const SAMPLE_MESSAGES: string[] = [
  "Hey! How are you doing?",
  "I'm doing great, thanks for asking!",
  "Did you see the new update?",
  "Yes! It looks amazing 🎉",
  "We should catch up sometime this week",
  "Definitely! How about Thursday?",
  "Thursday works perfectly for me",
  "Great! Let's meet at 3 PM",
  "Sounds good, see you then!",
  "Looking forward to it!",
  "By the way, did you finish the project?",
  "Almost done, just need to test a few things",
  "That's awesome! Let me know if you need help",
  "Will do, thanks!",
  "No problem at all 😊",
];

const REACTIONS = ["❤️", "👍", "😂", "😮", "😢", "🙏"];

const MENU_ITEMS = [
  { id: "reply", label: "Reply", icon: "arrow-undo-outline" as const },
  { id: "copy", label: "Copy", icon: "copy-outline" as const },
  { id: "delete", label: "Delete", icon: "trash-outline" as const },
];

const generateMockMessage = (id: number, baseTimestamp: Date): Message => {
  const isMe = id % 3 !== 0;
  const textIndex = id % SAMPLE_MESSAGES.length;
  const timestamp = new Date(baseTimestamp.getTime() - id * 60000 * 5); // 5 min intervals

  return {
    id: `msg-${id}`,
    text: SAMPLE_MESSAGES[textIndex],
    timestamp,
    sender: isMe ? "me" : "other",
    status: isMe
      ? (["sent", "delivered", "read"][id % 3] as MessageStatus)
      : undefined,
    senderName: isMe ? undefined : "Sarah Johnson",
    senderAvatar: isMe ? undefined : "S",
  };
};

// Initial 30 messages
const initialMessages = Array.from({ length: 30 }, (_, i) =>
  generateMockMessage(i, new Date())
);

// ============= UTILITIES =============
const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
};

const formatDateSeparator = (date: Date): string => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  // Normalize dates to compare only date part (ignore time)
  const normalizeDate = (d: Date) => {
    const normalized = new Date(d);
    normalized.setHours(0, 0, 0, 0);
    return normalized.getTime();
  };

  const messageDate = normalizeDate(date);
  const todayNormalized = normalizeDate(today);
  const yesterdayNormalized = normalizeDate(yesterday);

  if (messageDate === todayNormalized) return "Today";
  if (messageDate === yesterdayNormalized) return "Yesterday";

  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

const shouldShowDateSeparator = (
  current: Message,
  next: Message | null
): boolean => {
  // For inverted list (newest first), show separator when:
  // 1. It's the last item (oldest message) - always show
  // 2. Current and next message are on DIFFERENT days
  
  if (!next) return true; // Last item (oldest message)
  
  // Normalize dates to compare only date part (yyyy-mm-dd)
  const getCurrentDate = (d: Date) => {
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  
  const currentDate = getCurrentDate(current.timestamp);
  const nextDate = getCurrentDate(next.timestamp);
  
  // Show separator only when dates are different
  return currentDate !== nextDate;
};

// ============= THEME =============
const COLORS = {
  background: "#F8F9FA",
  myMessageBg: "#2e8a8a", // Màu xanh lam chủ đạo
  otherMessageBg: "#FFFFFF",
  myMessageText: "#FFFFFF",
  otherMessageText: "#2C3E50",
  timestamp: "#95A5A6",
  dateSeparator: "#2e8a8a", // Màu xanh lam chủ đạo
  dateSeparatorBg: "#e6f4f4", // Xanh lam nhạt
  border: "#E5E7EB",
  avatarBg: "#2e8a8a", // Màu xanh lam chủ đạo
  avatarText: "#FFFFFF",
  statusIcon: "#FFFFFF",
  statusIconRead: "#4db8b8", // Xanh lam sáng cho trạng thái đã đọc
  loaderColor: "#2e8a8a", // Màu xanh lam chủ đạo
};

// ============= COMPONENT =============
interface ChatContentProps {
  roomId: string;
}

const ChatContent: React.FC<ChatContentProps> = ({ roomId }) => {
  // WebSocket integration for real-time messages
  const { messages: wsMessages, isConnected } = useWebSocketChat(roomId);
  
  // REST API integration for initial messages
  const {
    messages: apiMessages,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useChatMessages(roomId ? Number(roomId) : null, 20);
  
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const flatListRef = useRef<FlatList>(null);

  // Get current user ID from JWT token
  useEffect(() => {
    const getUserIdFromToken = async () => {
      try {
        const token = await AsyncStorage.getItem("access_token_v1");
        console.log("[ChatContent] Token from storage:", token ? "exists" : "null");
        
        if (!token) {
          console.log("[ChatContent] No token found");
          return;
        }
        
        // Decode JWT token (format: header.payload.signature)
        const parts = token.split('.');
        if (parts.length !== 3) {
          console.error("[ChatContent] Invalid token format");
          return;
        }
        
        // Decode base64 payload
        const payload = JSON.parse(atob(parts[1]));
        console.log("[ChatContent] Decoded token payload:", payload);
        
        if (payload.id) {
          setCurrentUserId(payload.id);
          console.log("[ChatContent] Set userId from token:", payload.id);
        } else {
          console.warn("[ChatContent] No id field in token payload");
        }
      } catch (error) {
        console.error("[ChatContent] Error decoding token:", error);
      }
    };
    
    getUserIdFromToken();
  }, []);

  // Log API messages
  useEffect(() => {
    console.log("[ChatContent] API messages count:", apiMessages.length);
    console.log("[ChatContent] API messages:", apiMessages);
  }, [apiMessages]);

  // Log WebSocket messages
  useEffect(() => {
    console.log("[ChatContent] WebSocket messages count:", wsMessages.length);
    console.log("[ChatContent] WebSocket messages:", wsMessages);
  }, [wsMessages]);

  // Map API message to UI message format
  const mapToUIMessage = useCallback(
    (apiMsg: ChatMessageResponse): Message => {
      const isMe = currentUserId ? apiMsg.senderId === currentUserId : false;
      console.log(`[ChatContent] Mapping message ${apiMsg.id}: senderId=${apiMsg.senderId}, currentUserId=${currentUserId}, isMe=${isMe}`);
      return {
        id: apiMsg.id.toString(),
        text: apiMsg.content,
        timestamp: new Date(apiMsg.createdAt),
        sender: isMe ? "me" : "other",
        status: isMe ? "sent" : undefined,
        senderName: apiMsg.senderDisplayName,
        senderAvatar: apiMsg.senderAvatarUrl || undefined,
      };
    },
    [currentUserId]
  );

  // Merge API messages and WebSocket messages
  useEffect(() => {
    console.log("[ChatContent] Merge effect triggered - currentUserId:", currentUserId);
    if (!currentUserId) {
      console.log("[ChatContent] Skipping merge - no currentUserId");
      return;
    }

    // Map both sources to UI format
    const apiUIMessages = apiMessages.map(mapToUIMessage);
    const wsUIMessages = wsMessages.map(mapToUIMessage);
    
    console.log("[ChatContent] API UI messages:", apiUIMessages.length);
    console.log("[ChatContent] WS UI messages:", wsUIMessages.length);
    
    // Combine and deduplicate
    const combined = [...wsUIMessages, ...apiUIMessages];
    const unique = combined.filter(
      (msg, index, self) => self.findIndex((m) => m.id === msg.id) === index
    );
    
    console.log("[ChatContent] Combined messages:", combined.length);
    console.log("[ChatContent] Unique messages:", unique.length);
    
    // Sort by timestamp (newest first for inverted list)
    const sorted = unique.sort(
      (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
    );
    
    console.log("[ChatContent] Final sorted messages:", sorted.length);
    console.log("[ChatContent] Setting messages state:", sorted);
    setMessages(sorted);
  }, [apiMessages, wsMessages, mapToUIMessage, currentUserId]);

  // Popover state
  const [popover, setPopover] = useState<PopoverState>({
    visible: false,
    type: null,
    messageId: null,
    position: { x: 0, y: 0 },
  });

  const closePopover = () => {
    setPopover({
      visible: false,
      type: null,
      messageId: null,
      position: { x: 0, y: 0 },
    });
  };

  const handleReaction = (messageId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, reaction: emoji } : msg
      )
    );
    closePopover();
  };

  const handleRemoveReaction = (messageId: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, reaction: undefined } : msg
      )
    );
  };

  const handleMenuAction = (action: string, messageId: string) => {
    const message = messages.find((m) => m.id === messageId);
    if (!message) return;

    switch (action) {
      case "reply":
        console.log("Reply to:", message.text);
        // TODO: Implement reply functionality
        break;
      case "copy":
        console.log("Copy:", message.text);
        // TODO: Copy to clipboard
        break;
      case "delete":
        setMessages((prev) => prev.filter((m) => m.id !== messageId));
        break;
    }
    closePopover();
  };

  const loadMoreMessages = useCallback(() => {
    if (isFetchingNextPage || !hasNextPage) return;
    fetchNextPage();
  }, [isFetchingNextPage, hasNextPage, fetchNextPage]);

  const renderDateSeparator = (date: Date) => (
    <View style={styles.dateSeparatorContainer}>
      <View style={styles.dateSeparatorBadge}>
        <Text style={styles.dateSeparatorText}>
          {formatDateSeparator(date)}
        </Text>
      </View>
    </View>
  );

  const renderStatusIcon = (status?: MessageStatus) => {
    if (!status) return null;

    let iconName: keyof typeof Ionicons.glyphMap = "checkmark";
    let iconColor = COLORS.statusIcon;

    switch (status) {
      case "sending":
        iconName = "time-outline";
        break;
      case "sent":
        iconName = "checkmark";
        break;
      case "delivered":
        iconName = "checkmark-done";
        break;
      case "read":
        iconName = "checkmark-done";
        iconColor = COLORS.statusIconRead; // Sử dụng màu mới cho trạng thái đã đọc
        break;
    }

    return (
      <Ionicons
        name={iconName}
        size={14}
        color={iconColor}
        style={styles.statusIcon}
      />
    );
  };

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const isMe = item.sender === "me";
    const previousMessage =
      index < messages.length - 1 ? messages[index + 1] : null;
    const showDateSeparator = shouldShowDateSeparator(item, previousMessage);
    const nextMessage = index > 0 ? messages[index - 1] : null;
    const isLastInGroup =
      !nextMessage ||
      nextMessage.sender !== item.sender ||
      (nextMessage.timestamp.getTime() - item.timestamp.getTime()) / 1000 > 300; // 5 min gap

    const handlePress = (event: any) => {
      const { pageX, pageY } = event.nativeEvent;
      setPopover({
        visible: true,
        type: "reaction",
        messageId: item.id,
        position: { x: pageX, y: pageY },
      });
    };

    const handleLongPress = (event: any) => {
      const { pageX, pageY } = event.nativeEvent;
      setPopover({
        visible: true,
        type: "menu",
        messageId: item.id,
        position: { x: pageX, y: pageY },
      });
    };

    return (
      <>
        <View
          style={[
            styles.messageRow,
            isMe ? styles.myMessageRow : styles.otherMessageRow,
          ]}
        >
          {/* Avatar for other person's messages */}
          {!isMe && (
            <View style={styles.avatarContainer}>
              {isLastInGroup ? (
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {item.senderAvatar || "U"}
                  </Text>
                </View>
              ) : (
                <View style={styles.avatarSpacer} />
              )}
            </View>
          )}

          {/* Message Bubble Container */}
          <View style={styles.messageBubbleContainer}>
            <Pressable
              onPress={handlePress}
              onLongPress={handleLongPress}
              delayLongPress={300}
            >
              {/* Message Bubble */}
              <View
                style={[
                  styles.messageBubble,
                  isMe ? styles.myMessageBubble : styles.otherMessageBubble,
                  !isLastInGroup && styles.messageBubbleGrouped,
                ]}
              >
                {/* Message text */}
                <Text
                  style={[
                    styles.messageText,
                    isMe ? styles.myMessageText : styles.otherMessageText,
                  ]}
                >
                  {item.text}
                </Text>

                {/* Timestamp + Status */}
                <View style={styles.messageFooter}>
                  <Text
                    style={[
                      styles.timestamp,
                      isMe && styles.timestampOnPrimary,
                    ]}
                  >
                    {formatTime(item.timestamp)}
                  </Text>
                  {isMe && renderStatusIcon(item.status)}
                </View>
              </View>
            </Pressable>

            {/* Reaction Badge - Overlay on bubble corner */}
            {item.reaction && (
              <TouchableOpacity
                style={[
                  styles.reactionBadge,
                  isMe ? styles.reactionBadgeRight : styles.reactionBadgeLeft,
                ]}
                onPress={() => handleRemoveReaction(item.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.reactionText}>{item.reaction}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Date separator - render AFTER message, appears BEFORE on inverted list */}
        {showDateSeparator && renderDateSeparator(item.timestamp)}
      </>
    );
  };

  const renderFooter = () => {
    if (!isFetchingNextPage) return null;
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="small" color={COLORS.loaderColor} />
        <Text style={styles.loaderText}>Loading messages...</Text>
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons
        name="chatbubbles-outline"
        size={64}
        color={COLORS.dateSeparator}
      />
      <Text style={styles.emptyText}>No messages yet</Text>
      <Text style={styles.emptySubtext}>Start the conversation!</Text>
    </View>
  );

  const renderReactionPopover = () => {
    if (!popover.visible || popover.type !== "reaction") return null;

    return (
      <Modal
        transparent
        visible={popover.visible}
        onRequestClose={closePopover}
        animationType="fade"
      >
        <Pressable style={styles.modalOverlay} onPress={closePopover}>
          <View style={styles.reactionPickerContainer}>
            <View style={styles.reactionPicker}>
              {REACTIONS.map((emoji) => (
                <TouchableOpacity
                  key={emoji}
                  onPress={() => handleReaction(popover.messageId!, emoji)}
                  style={styles.reactionButton}
                >
                  <Text style={styles.reactionEmoji}>{emoji}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Pressable>
      </Modal>
    );
  };

  const renderMenuPopover = () => {
    if (!popover.visible || popover.type !== "menu") return null;

    return (
      <Modal
        transparent
        visible={popover.visible}
        onRequestClose={closePopover}
      >
        <Pressable style={styles.modalOverlay} onPress={closePopover}>
          <View
            style={[
              styles.popoverContainer,
              {
                top: popover.position.y - 120,
                left: Math.max(10, Math.min(popover.position.x - 100, 300)),
              },
            ]}
          >
            <View style={styles.menuContainer}>
              {MENU_ITEMS.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => handleMenuAction(item.id, popover.messageId!)}
                  style={styles.menuItem}
                >
                  <Ionicons
                    name={item.icon}
                    size={20}
                    color={COLORS.otherMessageText}
                  />
                  <Text style={styles.menuText}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Pressable>
      </Modal>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        inverted // Most recent at bottom
        onEndReached={loadMoreMessages}
        onEndReachedThreshold={0.3}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
        maintainVisibleContentPosition={{
          minIndexForVisible: 0,
          autoscrollToTopThreshold: 10,
        }}
      />

      {/* Popovers */}
      {renderReactionPopover()}
      {renderMenuPopover()}
    </View>
  );
};

// ============= STYLES =============
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingLeft: 8,
    paddingRight: 0,
    paddingVertical: 16,
    flexGrow: 1,
  },

  // Message Row
  messageRow: {
    flexDirection: "row",
    marginVertical: 4,
    alignItems: "flex-end",
    paddingHorizontal: 8,
  },
  myMessageRow: {
    justifyContent: "flex-end",
  },
  otherMessageRow: {
    justifyContent: "flex-start",
  },

  // Avatar
  avatarContainer: {
    width: 36,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.avatarBg,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.avatarText,
  },
  avatarSpacer: {
    width: 32,
    height: 32,
  },

  // Message Bubble
  messageBubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    alignSelf: "flex-start", // Allow bubble to size to content
    maxWidth: 280, // Fixed max width instead of percentage
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  myMessageBubble: {
    backgroundColor: COLORS.myMessageBg,
    borderBottomRightRadius: 4,
  },
  otherMessageBubble: {
    backgroundColor: COLORS.otherMessageBg,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  messageBubbleGrouped: {
    marginTop: 2,
  },

  // Sender Name
  senderName: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.avatarBg, // Sử dụng màu xanh lam chủ đạo
    marginBottom: 4,
  },

  // Message Text
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  myMessageText: {
    color: COLORS.myMessageText,
  },
  otherMessageText: {
    color: COLORS.otherMessageText,
  },

  // Footer (timestamp + status)
  messageFooter: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 4,
  },
  timestamp: {
    fontSize: 11,
    color: COLORS.timestamp,
  },
  timestampOnPrimary: {
    color: "rgba(255, 255, 255, 0.85)",
  },
  statusIcon: {
    marginLeft: 2,
  },

  // Date Separator
  dateSeparatorContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 16,
  },
  dateSeparatorBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: COLORS.dateSeparatorBg,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  dateSeparatorText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.dateSeparator,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  // Loader
  loaderContainer: {
    paddingVertical: 20,
    alignItems: "center",
  },
  loaderText: {
    marginTop: 8,
    fontSize: 13,
    color: COLORS.timestamp,
  },

  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    transform: [{ scaleY: -1 }],
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.dateSeparator,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.timestamp,
    marginTop: 4,
  },

  // Message Bubble Container (for reaction positioning)
  messageBubbleContainer: {
    position: "relative",
  },

  // Reaction Badge - Overlay style (đè lên bubble)
  reactionBadge: {
    position: "absolute",
    bottom: -4,
    right: 8, // Luôn hiển thị ở góc phải cho cả hai loại tin nhắn
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    zIndex: 10,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 2,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  reactionBadgeLeft: {
    // Không cần nữa, để trống để giữ style name
  },
  reactionBadgeRight: {
    // Không cần nữa, để trống để giữ style name
  },
  reactionText: {
    fontSize: 14,
    lineHeight: 16,
  },

  // Modal & Popover
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  popoverContainer: {
    position: "absolute",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },

  // Reaction Picker - Centered & Compact
  reactionPickerContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 6,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  reactionPicker: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  reactionButton: {
    padding: 6,
    borderRadius: 16,
    backgroundColor: "transparent",
  },
  reactionEmoji: {
    fontSize: 24,
  },

  // Context Menu
  menuContainer: {
    paddingVertical: 8,
    minWidth: 160,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  menuText: {
    fontSize: 15,
    color: COLORS.otherMessageText,
    fontWeight: "500",
  },
});

export default ChatContent;
