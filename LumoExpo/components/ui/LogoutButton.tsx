import { logoutAccount } from "@/apis/account.api";
import { useRouter } from "expo-router";
import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity } from "react-native";

const LogoutButton: React.FC = () => {
  const router = useRouter();

  const handleConfirmLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to log out of your account?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: handleLogout, // nếu chọn Logout thì gọi hàm thật
        },
      ]
    );
  };

  const handleLogout = async () => {
    try {
      const response = await logoutAccount();

      if (response.success) {
        router.replace("/login");
      } else {
        console.error("Logout failed:", response.message);
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <TouchableOpacity style={styles.logoutButton} onPress={handleConfirmLogout}>
      <Text style={styles.logoutButtonText}>Logout</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  logoutButton: {
    width: "100%",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DC2626",
    justifyContent: "center",
    alignItems: "center",
  },
  logoutButtonText: {
    color: "#DC2626",
    fontWeight: "600",
    fontSize: 14,
  },
});

export default LogoutButton;
