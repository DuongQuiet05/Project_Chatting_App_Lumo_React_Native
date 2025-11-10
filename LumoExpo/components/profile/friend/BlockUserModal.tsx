// src/components/profile/friend/BlockUserModal.tsx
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

export type BlockType = "MESSAGES_CALLS" | "FULL";

type Props = {
  visible: boolean;
  userName: string;
  blockType: BlockType; // chỉ để hiển thị nội dung tương ứng
  onClose: () => void;
  onConfirmBlock: () => void;
};

const BlockUserModal: React.FC<Props> = ({
  visible,
  userName,
  blockType,
  onClose,
  onConfirmBlock,
}) => {
  const isMessagesOnly = blockType === "MESSAGES_CALLS";

  const title = isMessagesOnly
    ? `Chặn tin nhắn & cuộc gọi từ ${userName}?`
    : `Chặn hoàn toàn ${userName}?`;

  const confirmText = isMessagesOnly
    ? "Chặn tin nhắn & cuộc gọi"
    : `Chặn ${userName}`;

  const iconName = isMessagesOnly ? "chatbubbles-outline" : "hand-left-outline";
  const iconColor = isMessagesOnly ? COLORS.primary : "#FF4D4F";
  const iconBg = isMessagesOnly ? COLORS.primarySoft : "rgba(255,77,79,0.12)";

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
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons
                name="close-outline"
                size={22}
                color={COLORS.primaryDarkText}
              />
            </TouchableOpacity>
          </View>

          {/* Icon minh hoạ */}
          <View style={styles.iconWrapper}>
            <View style={[styles.bigIconCircle, { backgroundColor: iconBg }]}>
              <Ionicons name={iconName} size={32} color={iconColor} />
            </View>
          </View>

          {/* Nội dung cuộn được */}
          <ScrollView
            style={styles.body}
            contentContainerStyle={styles.bodyContent}
            showsVerticalScrollIndicator={false}
          >
            {isMessagesOnly ? (
              <>
                <Text style={styles.paragraph}>
                  Sau khi chặn, <Text style={styles.bold}>{userName}</Text> sẽ
                  không thể gửi tin nhắn hoặc gọi điện cho bạn trong Lumo nữa.
                </Text>

                <Text style={styles.subTitle}>Bạn sẽ:</Text>
                <View style={styles.bulletList}>
                  <Text style={styles.bulletItem}>
                    • Không nhận tin nhắn mới từ {userName}.
                  </Text>
                  <Text style={styles.bulletItem}>
                    • Không nhận cuộc gọi thoại hoặc video từ họ.
                  </Text>
                  <Text style={styles.bulletItem}>
                    • Vẫn thấy được trang cá nhân và hoạt động công khai của họ.
                  </Text>
                </View>

                <Text style={styles.subTitle}>Họ sẽ:</Text>
                <View style={styles.bulletList}>
                  <Text style={styles.bulletItem}>
                    • Không được thông báo rằng bạn đã chặn.
                  </Text>
                  <Text style={styles.bulletItem}>
                    • Thấy trạng thái “Không thể gửi tin nhắn”.
                  </Text>
                </View>
              </>
            ) : (
              <>
                <Text style={styles.paragraph}>
                  Khi chặn hoàn toàn <Text style={styles.bold}>{userName}</Text>
                  , hai bạn sẽ không thể tương tác hoặc tìm thấy nhau trong
                  Lumo.
                </Text>

                <Text style={styles.subTitle}>Bạn sẽ:</Text>
                <View style={styles.bulletList}>
                  <Text style={styles.bulletItem}>
                    • Hủy kết bạn với {userName}.
                  </Text>
                  <Text style={styles.bulletItem}>
                    • Không nhận tin nhắn, cuộc gọi hay lời mời từ họ.
                  </Text>
                  <Text style={styles.bulletItem}>
                    • Ẩn nhật ký và hoạt động của họ khỏi trang cá nhân bạn.
                  </Text>
                </View>

                <Text style={styles.subTitle}>Họ sẽ:</Text>
                <View style={styles.bulletList}>
                  <Text style={styles.bulletItem}>
                    • Không được thông báo rằng bạn đã chặn.
                  </Text>
                  <Text style={styles.bulletItem}>
                    • Không thể tìm thấy bạn trong kết quả tìm kiếm.
                  </Text>
                  <Text style={styles.bulletItem}>
                    • Không xem được nội dung mới bạn đăng, kể cả công khai.
                  </Text>
                </View>
              </>
            )}

            <Text style={styles.noteText}>
              Bạn có thể bỏ chặn bất cứ lúc nào trong phần cài đặt quyền riêng
              tư.
            </Text>
          </ScrollView>

          {/* Footer cố định */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onClose}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.cancelText}>Không chặn</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.blockButton}
              onPress={onConfirmBlock}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.blockText}>{confirmText}</Text>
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
    marginBottom: 6,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  iconWrapper: {
    alignItems: "center",
    marginBottom: 8,
    marginTop: 4,
  },
  bigIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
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
    backgroundColor: "#FF4D4F",
  },
  blockText: {
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default BlockUserModal;
