// src/components/profile/ProfileBottomSheet.tsx
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import React from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export type SheetType =
  | "EDIT_NAME"
  | "EDIT_BIO"
  | "EDIT_AVATAR"
  | "CHANGE_PASSWORD"
  | "CHANGE_PHONE"
  | "VERIFY_PHONE_OTP"
  | "CHANGE_EMAIL"
  | "VERIFY_EMAIL_OTP"
  | null;

type Props = {
  visibleSheet: SheetType;
  onClose: () => void;

  // name
  tempFullName: string;
  tempDisplayName: string;
  onChangeFullName: (v: string) => void;
  onChangeDisplayName: (v: string) => void;
  onSaveName: () => void;

  // bio
  tempBio: string;
  onChangeBio: (v: string) => void;
  onSaveBio: () => void;

  // avatar
  tempAvatarUrl: string;
  onChangeAvatarUrl: (v: string) => void;
  onSaveAvatar: () => void;

  // password
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  onChangeCurrentPassword: (v: string) => void;
  onChangeNewPassword: (v: string) => void;
  onChangeConfirmPassword: (v: string) => void;
  onChangePassword: () => void;

  // phone
  tempPhone: string;
  onChangeTempPhone: (v: string) => void;
  onRequestChangePhone: () => void;
  phoneOtp: string;
  onChangePhoneOtp: (v: string) => void;
  onVerifyPhoneOtp: () => void;

  // email
  tempEmail: string;
  onChangeTempEmail: (v: string) => void;
  onRequestChangeEmail: () => void;
  emailOtp: string;
  onChangeEmailOtp: (v: string) => void;
  onVerifyEmailOtp: () => void;
};

const ProfileBottomSheet: React.FC<Props> = (props) => {
  const {
    visibleSheet,
    onClose,
    tempFullName,
    tempDisplayName,
    onChangeFullName,
    onChangeDisplayName,
    onSaveName,
    tempBio,
    onChangeBio,
    onSaveBio,
    tempAvatarUrl,
    onChangeAvatarUrl,
    onSaveAvatar,
    currentPassword,
    newPassword,
    confirmPassword,
    onChangeCurrentPassword,
    onChangeNewPassword,
    onChangeConfirmPassword,
    onChangePassword,
    tempPhone,
    onChangeTempPhone,
    onRequestChangePhone,
    phoneOtp,
    onChangePhoneOtp,
    onVerifyPhoneOtp,
    tempEmail,
    onChangeTempEmail,
    onRequestChangeEmail,
    emailOtp,
    onChangeEmailOtp,
    onVerifyEmailOtp,
  } = props;

  const renderContent = () => {
    switch (visibleSheet) {
      case "EDIT_NAME":
        return (
          <View style={styles.sheetContent}>
            <Text style={styles.sheetTitle}>Chỉnh sửa tên</Text>
            <Text style={styles.sheetSubtitle}>
              Họ tên thật sẽ dùng cho thông tin tài khoản.
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Họ và tên</Text>
              <TextInput
                style={styles.input}
                placeholder="Nhập họ tên"
                value={tempFullName}
                onChangeText={onChangeFullName}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Tên hiển thị</Text>
              <TextInput
                style={styles.input}
                placeholder="Tên xuất hiện trong chat"
                value={tempDisplayName}
                onChangeText={onChangeDisplayName}
              />
            </View>

            <View style={styles.sheetButtonRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={onClose}
              >
                <Text style={styles.secondaryButtonText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={onSaveName}
              >
                <Text style={styles.primaryButtonText}>Lưu</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case "EDIT_BIO":
        return (
          <View style={styles.sheetContent}>
            <Text style={styles.sheetTitle}>Chỉnh sửa giới thiệu</Text>
            <Text style={styles.sheetSubtitle}>
              Viết vài dòng về bạn, bạn bè sẽ thấy trên trang cá nhân.
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Giới thiệu</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Ví dụ: Thích code, thích chill, thích Lumo."
                value={tempBio}
                onChangeText={onChangeBio}
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.sheetButtonRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={onClose}
              >
                <Text style={styles.secondaryButtonText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={onSaveBio}
              >
                <Text style={styles.primaryButtonText}>Lưu</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case "EDIT_AVATAR":
        return (
          <View style={styles.sheetContent}>
            <Text style={styles.sheetTitle}>Đổi ảnh đại diện</Text>
            <Text style={styles.sheetSubtitle}>
              Bạn có thể nhập URL tạm thời, sau này nối với chức năng upload
              ảnh.
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Ảnh URL</Text>
              <TextInput
                style={styles.input}
                placeholder="https://..."
                value={tempAvatarUrl}
                onChangeText={onChangeAvatarUrl}
              />
            </View>

            <View style={styles.sheetButtonRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={onClose}
              >
                <Text style={styles.secondaryButtonText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={onSaveAvatar}
              >
                <Text style={styles.primaryButtonText}>Lưu</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case "CHANGE_PASSWORD":
        return (
          <ScrollView style={styles.sheetScroll} bounces={false}>
            <View style={styles.sheetContent}>
              <Text style={styles.sheetTitle}>Đổi mật khẩu</Text>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Mật khẩu hiện tại</Text>
                <TextInput
                  style={styles.input}
                  secureTextEntry
                  value={currentPassword}
                  onChangeText={onChangeCurrentPassword}
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Mật khẩu mới</Text>
                <TextInput
                  style={styles.input}
                  secureTextEntry
                  value={newPassword}
                  onChangeText={onChangeNewPassword}
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nhập lại mật khẩu mới</Text>
                <TextInput
                  style={styles.input}
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={onChangeConfirmPassword}
                />
              </View>

              <View style={styles.sheetButtonRow}>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={onClose}
                >
                  <Text style={styles.secondaryButtonText}>Hủy</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={onChangePassword}
                >
                  <Text style={styles.primaryButtonText}>Xác nhận</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        );

      case "CHANGE_PHONE":
        return (
          <View style={styles.sheetContent}>
            <Text style={styles.sheetTitle}>Đổi số điện thoại</Text>
            <Text style={styles.sheetSubtitle}>
              Sau khi nhập số mới, Lumo sẽ gửi mã OTP để xác nhận.
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Số điện thoại mới</Text>
              <TextInput
                style={styles.input}
                keyboardType="phone-pad"
                value={tempPhone}
                onChangeText={onChangeTempPhone}
              />
            </View>

            <View style={styles.sheetButtonRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={onClose}
              >
                <Text style={styles.secondaryButtonText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={onRequestChangePhone}
              >
                <Text style={styles.primaryButtonText}>Gửi mã OTP</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case "VERIFY_PHONE_OTP":
        return (
          <View style={styles.sheetContent}>
            <Text style={styles.sheetTitle}>Xác nhận OTP</Text>
            <Text style={styles.sheetSubtitle}>
              Nhập mã OTP đã gửi đến số điện thoại mới.
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Mã OTP</Text>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                maxLength={6}
                value={phoneOtp}
                onChangeText={onChangePhoneOtp}
              />
            </View>

            <View style={styles.sheetButtonRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={onClose}
              >
                <Text style={styles.secondaryButtonText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={onVerifyPhoneOtp}
              >
                <Text style={styles.primaryButtonText}>Xác nhận</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case "CHANGE_EMAIL":
        return (
          <View style={styles.sheetContent}>
            <Text style={styles.sheetTitle}>Đổi email</Text>
            <Text style={styles.sheetSubtitle}>
              Email dùng để đăng nhập và khôi phục tài khoản.
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email mới</Text>
              <TextInput
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                value={tempEmail}
                onChangeText={onChangeTempEmail}
              />
            </View>

            <View style={styles.sheetButtonRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={onClose}
              >
                <Text style={styles.secondaryButtonText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={onRequestChangeEmail}
              >
                <Text style={styles.primaryButtonText}>Gửi mã OTP</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case "VERIFY_EMAIL_OTP":
        return (
          <View style={styles.sheetContent}>
            <Text style={styles.sheetTitle}>Xác nhận email</Text>
            <Text style={styles.sheetSubtitle}>
              Nhập mã OTP đã gửi đến email mới.
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Mã OTP</Text>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                maxLength={6}
                value={emailOtp}
                onChangeText={onChangeEmailOtp}
              />
            </View>

            <View style={styles.sheetButtonRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={onClose}
              >
                <Text style={styles.secondaryButtonText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={onVerifyEmailOtp}
              >
                <Text style={styles.primaryButtonText}>Xác nhận</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <Modal
      visible={visibleSheet !== null}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalOverlay} />
      </TouchableWithoutFeedback>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.sheetWrapper}
      >
        <Pressable style={styles.sheetContainer}>
          <View style={styles.sheetHandle} />
          {renderContent()}
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  sheetWrapper: {
    justifyContent: "flex-end",
  },
  sheetContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#D0D0D0",
    alignSelf: "center",
    marginBottom: 8,
  },
  sheetScroll: {
    maxHeight: 420,
  },
  sheetContent: {
    paddingTop: 4,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
    marginBottom: 4,
  },
  sheetSubtitle: {
    fontSize: 13,
    color: COLORS.mutedText,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 13,
    color: COLORS.mutedText,
    marginBottom: 4,
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.primaryDarkText,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  sheetButtonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  primaryButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    marginLeft: 8,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  secondaryButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#F0F0F0",
  },
  secondaryButtonText: {
    color: COLORS.primaryDarkText,
    fontSize: 14,
    fontWeight: "500",
  },
});

export default ProfileBottomSheet;
