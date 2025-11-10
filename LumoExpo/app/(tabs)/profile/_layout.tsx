import { Stack } from "expo-router";
import React from "react";

export default function ProfileStackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />

      <Stack.Screen name="friend-list" />
      <Stack.Screen name="friend-request-list" />
      <Stack.Screen name="conversation-info" />
      <Stack.Screen name="nickname" />
      <Stack.Screen name="test" />
    </Stack>
  );
}
