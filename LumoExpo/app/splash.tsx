import { getAccessToken } from "@/utils/auth/authStorage"; // hàm lấy token
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function SplashScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Kiểm tra token khi app load
    const checkToken = async () => {
      const token = await getAccessToken();
      if (token) {
        // Nếu có token thì vào tab chính
        router.replace("/(tabs)");
      } else {
        // Nếu không có token thì thôi
      }
      setIsLoading(false);
    };

    checkToken();
  }, [router]);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2e8a8a" />
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f6f6",
  },
});
