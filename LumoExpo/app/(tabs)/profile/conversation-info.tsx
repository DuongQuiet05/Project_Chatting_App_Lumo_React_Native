// src/screens/chat/ConversationInfoScreen.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BlockFullBlockModal from "@/components/profile/friend/BlockFullBlockModal";
import BlockMessagesCallsModal from "@/components/profile/friend/BlockMessagesCallsModal";
import QuickReactionModal from "@/components/profile/friend/QuickReactionModal";
import BackButton from "@/components/ui/BackButton";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { router } from "expo-router";

type ConversationInfoScreenProps = {};

type BlockType = "MESSAGES_CALLS" | "FULL";

const MOCK_USER_NAME = "Nguyễn Văn A";
const MOCK_EMAIL = "an.nguyen@example.com";

const ConversationInfoScreen: React.FC<ConversationInfoScreenProps> = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const [isBlockTypePopoverVisible, setBlockTypePopoverVisible] =
    useState(false);
  const [isBlockMessagesModalVisible, setBlockMessagesModalVisible] =
    useState(false);
  const [isBlockFullModalVisible, setBlockFullModalVisible] = useState(false);

  const [isQuickReactionVisible, setQuickReactionVisible] = useState(false);
  const [quickReaction, setQuickReaction] = useState<string>("👍");

  const handleToggleNotification = () => {
    setNotificationsEnabled((prev) => !prev);
  };

  const handleOpenProfile = () => {
    console.log("Go to personal profile");
  };

  const handleOpenNicknameScreen = () => {
    router.push("/profile/nickname");
  };

  const handleOpenCreateGroup = () => {
    console.log("Create group chat with user");
  };

  const handleOpenMediaScreen = () => {
    console.log("Open shared media screen");
  };

  const handleOpenCommonGroups = () => {
    console.log("Open common groups");
  };

  const handlePressBlock = () => {
    setBlockTypePopoverVisible(true);
  };

  const handleSelectBlockType = (type: BlockType) => {
    setBlockTypePopoverVisible(false);
    if (type === "MESSAGES_CALLS") {
      setBlockMessagesModalVisible(true);
    } else {
      setBlockFullModalVisible(true);
    }
  };

  const handleConfirmBlockMessages = () => {
    console.log("Blocked messages & calls for user");
    setBlockMessagesModalVisible(false);
  };

  const handleConfirmBlockFull = () => {
    console.log("Fully blocked user");
    setBlockFullModalVisible(false);
  };

  const handleSelectQuickReaction = (emoji: string) => {
    setQuickReaction(emoji);
    setQuickReactionVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerSide}>
          <BackButton />
        </View>
        <View style={styles.headerTitleWrapper}>
          <Text style={styles.headerTitle}>{MOCK_USER_NAME}</Text>
        </View>
        <View style={styles.headerSideRight} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar + name */}
        <View style={styles.avatarSection}>
          <View style={styles.bigAvatar}>
            <Ionicons name="person" size={54} color="#FFFFFF" />
          </View>
          <Text style={styles.userName}>{MOCK_USER_NAME}</Text>

          <View style={styles.emailTag}>
            <Ionicons
              name="at-outline"
              size={14}
              color={COLORS.mutedText}
              style={{ marginRight: 4 }}
            />
            <Text style={styles.emailText}>{MOCK_EMAIL}</Text>
          </View>
        </View>

        {/* Row: Trang cá nhân / Thông báo */}
        <View style={styles.quickActionsRow}>
          <TouchableOpacity
            style={styles.quickAction}
            onPress={handleOpenProfile}
          >
            <View style={styles.quickActionIcon}>
              <Ionicons
                name="person-circle-outline"
                size={24}
                color={COLORS.primary}
              />
            </View>
            <Text style={styles.quickActionLabel}>Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={handleToggleNotification}
          >
            <View
              style={[
                styles.quickActionIcon,
                notificationsEnabled && styles.quickActionIconActive,
              ]}
            >
              <Ionicons
                name={
                  notificationsEnabled
                    ? "notifications"
                    : "notifications-off-outline"
                }
                size={22}
                color={notificationsEnabled ? "#FFFFFF" : COLORS.primary}
              />
            </View>
            <Text
              style={[
                styles.quickActionLabel,
                notificationsEnabled && styles.quickActionLabelActive,
              ]}
            >
              {notificationsEnabled ? "Notifications on" : "Notifications off"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Section: Tùy chỉnh */}
        <Text style={styles.sectionTitle}>Customization</Text>
        <View style={styles.sectionCard}>
          <TouchableOpacity
            style={styles.rowItem}
            onPress={handleOpenNicknameScreen}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="pricetag-outline"
                size={20}
                color={COLORS.primary}
                style={styles.rowIcon}
              />
              <View>
                <Text style={styles.rowTitle}>Nickname</Text>
                <Text style={styles.rowSubtitle}>
                  Set a custom name for {MOCK_USER_NAME} in this conversation.
                </Text>
              </View>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.mutedText}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.rowItem}
            onPress={() => setQuickReactionVisible(true)}
          >
            <View style={styles.rowLeft}>
              <Text style={styles.quickEmoji}>{quickReaction}</Text>
              <View>
                <Text style={styles.rowTitle}>Quick reaction</Text>
                <Text style={styles.rowSubtitle}>
                  Choose a default emoji for quick reactions.
                </Text>
              </View>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.mutedText}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.rowItem}>
            <View style={styles.rowLeft}>
              <Ionicons
                name="color-palette-outline"
                size={20}
                color={COLORS.primary}
                style={styles.rowIcon}
              />
              <View>
                <Text style={styles.rowTitle}>Theme</Text>
                <Text style={styles.rowSubtitle}>
                  Change the background and chat bubbles for this conversation.
                </Text>
              </View>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.mutedText}
            />
          </TouchableOpacity>
        </View>

        {/* Section: Hành động khác */}
        <Text style={styles.sectionTitle}>More actions</Text>
        <View style={styles.sectionCard}>
          <TouchableOpacity
            style={styles.rowItem}
            onPress={handleOpenCreateGroup}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="people-outline"
                size={20}
                color={COLORS.primary}
                style={styles.rowIcon}
              />
              <Text style={styles.rowTitle}>
                Create group chat with this person
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.mutedText}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.rowItem}
            onPress={handleOpenMediaScreen}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="images-outline"
                size={20}
                color={COLORS.primary}
                style={styles.rowIcon}
              />
              <Text style={styles.rowTitle}>Shared photos, files & links</Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.mutedText}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.rowItem}
            onPress={handleOpenCommonGroups}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="chatbubbles-outline"
                size={20}
                color={COLORS.primary}
                style={styles.rowIcon}
              />
              <Text style={styles.rowTitle}>Groups in common</Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.mutedText}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.rowItem, styles.blockRow]}
            onPress={handlePressBlock}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="ban-outline"
                size={20}
                color="#FF4D4F"
                style={styles.rowIcon}
              />
              <View>
                <Text style={[styles.rowTitle, styles.blockRowTitle]}>
                  Block {MOCK_USER_NAME}
                </Text>
                <Text style={styles.rowSubtitle}>
                  Stop them from bothering you in this conversation.
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Popover chọn loại chặn */}
      <BlockTypePopover
        visible={isBlockTypePopoverVisible}
        onClose={() => setBlockTypePopoverVisible(false)}
        onSelect={handleSelectBlockType}
        userName={MOCK_USER_NAME}
      />

      {/* Modal chặn tin nhắn & cuộc gọi */}
      <BlockMessagesCallsModal
        visible={isBlockMessagesModalVisible}
        userName={MOCK_USER_NAME}
        onClose={() => setBlockMessagesModalVisible(false)}
        onConfirmBlock={handleConfirmBlockMessages}
      />

      {/* Modal chặn hoàn toàn */}
      <BlockFullBlockModal
        visible={isBlockFullModalVisible}
        userName={MOCK_USER_NAME}
        onClose={() => setBlockFullModalVisible(false)}
        onConfirmBlock={handleConfirmBlockFull}
      />

      {/* Modal cảm xúc nhanh */}
      <QuickReactionModal
        visible={isQuickReactionVisible}
        onClose={() => setQuickReactionVisible(false)}
        selectedEmoji={quickReaction}
        onSelectEmoji={handleSelectQuickReaction}
      />
    </SafeAreaView>
  );
};

/** Popover nhỏ chọn loại chặn */
type BlockTypePopoverProps = {
  visible: boolean;
  onClose: () => void;
  onSelect: (type: BlockType) => void;
  userName: string;
};

const BlockTypePopover: React.FC<BlockTypePopoverProps> = ({
  visible,
  onClose,
  onSelect,
  userName,
}) => {
  if (!visible) return null;

  const handleSelect = (type: BlockType) => {
    onSelect(type);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.popoverOverlay} />
      </TouchableWithoutFeedback>

      <View style={styles.popoverContainer}>
        <View style={styles.popoverCard}>
          <Text style={styles.popoverTitle}>Block {userName}</Text>

          <TouchableOpacity
            style={styles.popoverItem}
            onPress={() => handleSelect("MESSAGES_CALLS")}
          >
            <Ionicons
              name="chatbubbles-outline"
              size={18}
              color={COLORS.primary}
              style={{ marginRight: 8 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.popoverItemTitle}>
                Block messages & calls
              </Text>
              <Text style={styles.popoverItemSubtitle}>
                You won&apos;t receive messages or calls from this person.
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.popoverItem}
            onPress={() => handleSelect("FULL")}
          >
            <Ionicons
              name="hand-left-outline"
              size={18}
              color="#FF4D4F"
              style={{ marginRight: 8 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={[styles.popoverItemTitle, { color: "#FF4D4F" }]}>
                Block completely
              </Text>
              <Text style={styles.popoverItemSubtitle}>
                Unfriend and hide all interactions with this person.
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 4,
    flexDirection: "row",
    alignItems: "center",
  },
  headerSide: {},
  headerSideRight: {
    width: 32,
  },
  headerTitleWrapper: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },

  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  avatarSection: {
    alignItems: "center",
    marginTop: 12,
    marginBottom: 16,
  },
  bigAvatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  userName: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  emailTag: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: COLORS.card,
    marginTop: 6,
  },
  emailText: {
    fontSize: 12,
    color: COLORS.mutedText,
  },

  quickActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  quickAction: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  quickActionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  quickActionIconActive: {
    backgroundColor: COLORS.primary,
  },
  quickActionLabel: {
    fontSize: 13,
    color: COLORS.primaryDarkText,
    textAlign: "center",
  },
  quickActionLabelActive: {
    color: COLORS.primary,
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.mutedText,
    marginTop: 8,
    marginBottom: 4,
  },
  sectionCard: {
    borderRadius: 16,
    backgroundColor: COLORS.card,
    overflow: "hidden",
  },
  rowItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  rowIcon: {
    marginRight: 10,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: COLORS.primaryDarkText,
  },
  rowSubtitle: {
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
    marginRight: 20,
  },

  quickEmoji: {
    fontSize: 24,
    marginRight: 10,
  },

  blockRow: {
    borderBottomWidth: 0,
  },
  blockRowTitle: {
    color: "#FF4D4F",
  },

  popoverOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  popoverContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 32,
    paddingHorizontal: 32,
    justifyContent: "flex-end",
  },
  popoverCard: {
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
  },
  popoverTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
    marginBottom: 6,
  },
  popoverItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 6,
  },
  popoverItemTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.primaryDarkText,
  },
  popoverItemSubtitle: {
    fontSize: 12,
    color: COLORS.mutedText,
  },
});

export default ConversationInfoScreen;
