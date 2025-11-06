import LogoutButton from "@/components/ui/LogoutButton";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <LogoutButton></LogoutButton>
    </SafeAreaView>
  );
}
