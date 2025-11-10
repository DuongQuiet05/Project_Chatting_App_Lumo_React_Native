// src/screens/profile/ProfileScreen.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProfileActivitySection from "@/components/profile/ProfileActivitySection";
import ProfileBioCard from "@/components/profile/ProfileBioCard";
import ProfileBottomSheet, {
  SheetType,
} from "@/components/profile/ProfileBottomSheet";
import ProfileContactSection from "@/components/profile/ProfileContactSection";
import ProfileHeaderCard from "@/components/profile/ProfileHeaderCard";
import ProfileSecuritySection from "@/components/profile/ProfileSecuritySection";
import ProfileStatsRow from "@/components/profile/ProfileStatsRow";
import LogoutButton from "@/components/ui/LogoutButton"; // ⬅️ thêm dòng này
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { useRouter } from "expo-router";

const ProfileScreen: React.FC = () => {
  const router = useRouter();

  // mock data
  const [fullName, setFullName] = useState("Nguyễn Văn A");
  const [displayName, setDisplayName] = useState("lumo.a");
  const [bio, setBio] = useState(
    "Living, learning, and sending memes on Lumo."
  );
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const [email, setEmail] = useState("user@example.com");
  const [phone, setPhone] = useState("+84 912 345 678");

  // temp state cho form
  const [tempFullName, setTempFullName] = useState(fullName);
  const [tempDisplayName, setTempDisplayName] = useState(displayName);
  const [tempBio, setTempBio] = useState(bio);
  const [tempAvatarUrl, setTempAvatarUrl] = useState(avatarUrl ?? "");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [tempPhone, setTempPhone] = useState(phone);
  const [phoneOtp, setPhoneOtp] = useState("");

  const [tempEmail, setTempEmail] = useState(email);
  const [emailOtp, setEmailOtp] = useState("");

  const [activeSheet, setActiveSheet] = useState<SheetType>(null);

  const openSheet = (type: SheetType) => {
    if (type === "EDIT_NAME") {
      setTempFullName(fullName);
      setTempDisplayName(displayName);
    } else if (type === "EDIT_BIO") {
      setTempBio(bio);
    } else if (type === "EDIT_AVATAR") {
      setTempAvatarUrl(avatarUrl ?? "");
    } else if (type === "CHANGE_PHONE") {
      setTempPhone(phone);
    } else if (type === "CHANGE_EMAIL") {
      setTempEmail(email);
    }
    setActiveSheet(type);
  };

  const closeSheet = () => {
    setActiveSheet(null);
  };

  const handleSaveName = () => {
    setFullName(tempFullName.trim());
    setDisplayName(tempDisplayName.trim());
    // TODO: call API updateProfile({ fullName, displayName })
    closeSheet();
  };

  const handleSaveBio = () => {
    setBio(tempBio.trim());
    // TODO: call API updateProfile({ bio })
    closeSheet();
  };

  const handleSaveAvatar = () => {
    setAvatarUrl(tempAvatarUrl.trim() || null);
    // TODO: call API update avatar
    closeSheet();
  };

  const handleChangePassword = () => {
    // TODO: validate newPassword === confirmPassword và call API change password
    closeSheet();
  };

  const handleRequestChangePhone = () => {
    // TODO: call API gửi OTP tới tempPhone
    setActiveSheet("VERIFY_PHONE_OTP");
  };

  const handleVerifyPhoneOtp = () => {
    // TODO: call API verify OTP cho phone
    setPhone(tempPhone.trim());
    setPhoneOtp("");
    closeSheet();
  };

  const handleRequestChangeEmail = () => {
    // TODO: call API gửi OTP tới tempEmail
    setActiveSheet("VERIFY_EMAIL_OTP");
  };

  const handleVerifyEmailOtp = () => {
    // TODO: call API verify OTP cho email
    setEmail(tempEmail.trim());
    setEmailOtp("");
    closeSheet();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
        <TouchableOpacity style={styles.headerIconButton}>
          <Ionicons
            name="settings-outline"
            size={22}
            color={COLORS.primaryDarkText}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <ProfileHeaderCard
          fullName={fullName}
          displayName={displayName}
          avatarUrl={avatarUrl}
          onEditName={() => openSheet("EDIT_NAME")}
          onEditAvatar={() => openSheet("EDIT_AVATAR")}
        />

        <ProfileBioCard bio={bio} onEditBio={() => openSheet("EDIT_BIO")} />

        <ProfileStatsRow
          friendsCount={128}
          pendingRequests={5}
          postsCount={23}
        />

        <ProfileContactSection
          phone={phone}
          email={email}
          onPressChangePhone={() => openSheet("CHANGE_PHONE")}
          onPressChangeEmail={() => openSheet("CHANGE_EMAIL")}
        />

        <ProfileSecuritySection
          onPressChangePassword={() => openSheet("CHANGE_PASSWORD")}
        />

        <ProfileActivitySection
          onPressFriends={() => router.push("/profile/friend-list")}
          onPressFriendRequests={() =>
            router.push("/profile/friend-request-list")
          }
        />

        {/* Logout section ở dưới cùng */}
        <View style={styles.logoutSection}>
          <LogoutButton />
        </View>
      </ScrollView>

      <ProfileBottomSheet
        visibleSheet={activeSheet}
        onClose={closeSheet}
        tempFullName={tempFullName}
        tempDisplayName={tempDisplayName}
        onChangeFullName={setTempFullName}
        onChangeDisplayName={setTempDisplayName}
        onSaveName={handleSaveName}
        tempBio={tempBio}
        onChangeBio={setTempBio}
        onSaveBio={handleSaveBio}
        tempAvatarUrl={tempAvatarUrl}
        onChangeAvatarUrl={setTempAvatarUrl}
        onSaveAvatar={handleSaveAvatar}
        currentPassword={currentPassword}
        newPassword={newPassword}
        confirmPassword={confirmPassword}
        onChangeCurrentPassword={setCurrentPassword}
        onChangeNewPassword={setNewPassword}
        onChangeConfirmPassword={setConfirmPassword}
        onChangePassword={handleChangePassword}
        tempPhone={tempPhone}
        onChangeTempPhone={setTempPhone}
        onRequestChangePhone={handleRequestChangePhone}
        phoneOtp={phoneOtp}
        onChangePhoneOtp={setPhoneOtp}
        onVerifyPhoneOtp={handleVerifyPhoneOtp}
        tempEmail={tempEmail}
        onChangeTempEmail={setTempEmail}
        onRequestChangeEmail={handleRequestChangeEmail}
        emailOtp={emailOtp}
        onChangeEmailOtp={setEmailOtp}
        onVerifyEmailOtp={handleVerifyEmailOtp}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  headerIconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  logoutSection: {
    marginTop: 24,
    marginBottom: 8,
  },
});

export default ProfileScreen;
