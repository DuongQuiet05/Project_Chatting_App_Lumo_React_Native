import { useTokenValidator } from "@/utils/auth/TokenValidator";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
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
        headerShown: false,
        tabBarActiveTintColor: "#2e8a8a",
        tabBarInactiveTintColor: "#999",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Chat",
          tabBarIcon: ({ color }) => (
            <AntDesign name="message" size={22} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Menu",
          tabBarIcon: ({ color }) => (
            <Entypo name="menu" size={32} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
