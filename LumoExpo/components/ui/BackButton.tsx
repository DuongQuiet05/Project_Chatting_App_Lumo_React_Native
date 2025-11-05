import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable } from "react-native";

const BackButton = () => {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.back()} style={{ padding: 10 }}>
      <Ionicons name="chevron-back" size={28} color="#2e8a8a" />
    </Pressable>
  );
};

export default BackButton;
