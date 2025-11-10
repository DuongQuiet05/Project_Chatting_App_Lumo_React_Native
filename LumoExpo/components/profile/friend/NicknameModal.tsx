// src/components/chat/NicknameModal.tsx
import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

type Props = {
  visible: boolean;
  user: AccountResponse;
  initialNickname: string;
  onClose: () => void;
  onSave: (userId: number, nickname: string) => void;
};

const NicknameModal: React.FC<Props> = ({
  visible,
  user,
  initialNickname,
  onClose,
  onSave,
}) => {
  const [value, setValue] = useState(initialNickname);

  useEffect(() => {
    setValue(initialNickname);
  }, [initialNickname, visible]);

  const handleSave = () => {
    onSave(user.id as number, value);
  };

  const displayName =
    user.fullName || user.displayName || user.email || "Người dùng";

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
          <View style={styles.headerRow}>
            <Text style={styles.title}>Đặt biệt danh</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons
                name="close-outline"
                size={22}
                color={COLORS.primaryDarkText}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>{displayName}</Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập biệt danh..."
            placeholderTextColor={COLORS.mutedText}
            value={value}
            onChangeText={setValue}
          />

          <View style={styles.footerRow}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Hủy</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>Lưu</Text>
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
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.mutedText,
    marginBottom: 8,
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: COLORS.primaryDarkText,
    backgroundColor: "#FAFAFA",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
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
  saveButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
  },
  saveText: {
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default NicknameModal;
