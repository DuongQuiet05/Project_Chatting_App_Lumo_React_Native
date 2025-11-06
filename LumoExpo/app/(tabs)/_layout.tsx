import { useTokenValidator } from "@/utils/auth/TokenValidator";
import { Tabs, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";

export default function TabLayout() {
  const { validateToken } = useTokenValidator();
  const router = useRouter();
  const [isTokenValid, setIsTokenValid] = useState(false); // Để điều hướng khi token hợp lệ

  useEffect(() => {
    // Kiểm tra token khi app load hoặc khi vào tab
    const checkToken = async () => {
      const tokenValid = await validateToken(); // Kiểm tra token
      if (tokenValid) {
        setIsTokenValid(true); // Nếu token hợp lệ, cho phép vào tab
      } else {
        router.replace("/login"); // Nếu không có token, điều hướng về login
      }
    };

    checkToken();
  }, [router, validateToken]);

  if (!isTokenValid) {
    return null; // Nếu chưa có token hợp lệ, không render TabLayout
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "red",
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />
    </Tabs>
  );
}
