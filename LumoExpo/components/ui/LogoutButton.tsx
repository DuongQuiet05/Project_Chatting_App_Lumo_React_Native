// components/ui/LogoutButton.tsx
import { logoutAccount } from "@/apis/account.api";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

const LogoutButton: React.FC = () => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      // Gọi hàm logoutAccount để gửi request đến API và logout
      const response = await logoutAccount();

      // Sau khi logout thành công, điều hướng về màn hình login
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
    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
      <Text style={styles.logoutButtonText}>Logout</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  logoutButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#DC2626", // Màu đỏ cho logout
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
});

export default LogoutButton;
