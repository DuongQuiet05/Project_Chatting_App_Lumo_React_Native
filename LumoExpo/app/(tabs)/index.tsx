import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { createDirectRoom } from "@/apis/chat.api";
import { ChatScreen } from "@/components/ChatScreen";
import LogoutButton from "@/components/ui/LogoutButton";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";

const HomeScreen: React.FC = () => {
  const [roomId, setRoomId] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      const room = await createDirectRoom(2); // chat với account id = 2
      setRoomId(room.id);
    })();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      {/* Header Lumo cố định */}
      <View style={styles.header}>
        <Text style={styles.logoText}>Lumo</Text>
        <LogoutButton />
      </View>

      {roomId ? <ChatScreen roomId={roomId} /> : <Text>loadding...</Text>}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    paddingTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.background,
  },
  logoText: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.primaryDarkText,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  searchContainer: {
    marginTop: 4,
    marginBottom: 8,
  },
  searchInner: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.primaryDarkText,
  },
  filterRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 8,
    backgroundColor: "#FFFFFF",
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: 13,
    color: COLORS.mutedText,
  },
  filterChipTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  unreadBadge: {
    position: "absolute",
    right: -2,
    top: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  unreadBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  chatContent: {
    flex: 1,
  },
  chatTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  chatName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  chatSubtitle: {
    fontSize: 13,
    color: COLORS.mutedText,
  },
  footerLoading: {
    paddingVertical: 12,
    alignItems: "center",
  },
  footerEnd: {
    paddingVertical: 12,
    alignItems: "center",
  },
  footerEndText: {
    fontSize: 13,
    color: COLORS.mutedText,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyState: {
    position: "absolute",
    bottom: 40,
    left: 16,
    right: 16,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.mutedText,
    textAlign: "center",
  },
});

export default HomeScreen;
