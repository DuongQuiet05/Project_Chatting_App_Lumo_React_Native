import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import React from "react";
import "react-native-reanimated";
import Toast from "react-native-toast-message";

// Tạo QueryClient cho React Query
const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }} />

      {/* Toast configuration */}
      <Toast
        position="top" // Vị trí hiển thị Toast ở trên
        topOffset={80} // Khoảng cách từ trên cùng màn hình
        visibilityTime={3000} // Thời gian Toast hiển thị
      />
    </QueryClientProvider>
  );
}
