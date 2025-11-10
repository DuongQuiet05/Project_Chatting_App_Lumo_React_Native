// src/components/profile/friend/BlockMessagesCallsModal.tsx
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

type Props = {
  visible: boolean;
  userName: string;
  onClose: () => void;
  onConfirmBlock: () => void;
};

const BlockMessagesCallsModal: React.FC<Props> = ({
  visible,
  userName,
  onClose,
  onConfirmBlock,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>

      <View style={styles.centerWrapper}>
        <View style={styles.card}>
          {/* Header */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>
              Block messages & calls from {userName}?
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons
                name="close-outline"
                size={22}
                color={COLORS.primaryDarkText}
              />
            </TouchableOpacity>
          </View>

          {/* Warning row under title */}
          <View style={styles.iconRow}>
            <View style={styles.iconBadgePrimary}>
              <Ionicons
                name="chatbubbles-outline"
                size={18}
                color={COLORS.primary}
              />
            </View>
            <Text style={styles.iconText}>
              You won&apos;t receive messages or calls from {userName} after
              this.
            </Text>
          </View>

          {/* Nội dung cuộn được */}
          <ScrollView
            style={styles.body}
            contentContainerStyle={styles.bodyContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.paragraph}>
              After blocking, <Text style={styles.bold}>{userName}</Text> will
              no longer be able to send you messages or call you on Lumo.
            </Text>

            <Text style={styles.subTitle}>You will:</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>
                • No longer receive new messages from {userName}.
              </Text>
              <Text style={styles.bulletItem}>
                • Not receive voice or video calls from them.
              </Text>
              <Text style={styles.bulletItem}>
                • Still be able to see their profile and public activity.
              </Text>
            </View>

            <Text style={styles.subTitle}>They will:</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>
                • Not be notified that you blocked them.
              </Text>
              <Text style={styles.bulletItem}>
                • May see a “Can&apos;t send messages” status.
              </Text>
            </View>

            <Text style={styles.noteText}>
              You can unblock this person anytime in your privacy settings.
            </Text>
          </ScrollView>

          {/* Footer cố định */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onClose}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.cancelText}>Don&apos;t block</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.blockButton}
              onPress={onConfirmBlock}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.blockText}>Block</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  centerWrapper: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxHeight: "80%",
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
    flex: 1,
    marginRight: 8,
  },

  // new icon row
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 2,
    paddingVertical: 6,
    marginBottom: 6,
    marginTop: 2,
  },
  iconBadgePrimary: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
    backgroundColor: COLORS.primarySoft,
  },
  iconText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.mutedText,
  },

  body: {
    flexGrow: 0,
  },
  bodyContent: {
    paddingVertical: 6,
  },
  paragraph: {
    fontSize: 14,
    color: COLORS.primaryDarkText,
    marginBottom: 10,
  },
  bold: {
    fontWeight: "600",
  },
  subTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
    marginTop: 6,
    marginBottom: 4,
  },
  bulletList: {
    marginLeft: 4,
    marginBottom: 4,
  },
  bulletItem: {
    fontSize: 13,
    color: COLORS.primaryDarkText,
    marginBottom: 2,
  },
  noteText: {
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 8,
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#F3F3F3",
    marginRight: 8,
  },
  cancelText: {
    fontSize: 14,
    color: COLORS.primaryDarkText,
    fontWeight: "500",
  },
  blockButton: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
  },
  blockText: {
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default BlockMessagesCallsModal;
