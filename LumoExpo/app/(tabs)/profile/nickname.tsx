// src/screens/chat/NicknameScreen.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import NicknameModal from "@/components/profile/friend/NicknameModal";
import BackButton from "@/components/ui/BackButton";
import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";

type Participant = AccountResponse & { roles?: string[] };

const MOCK_PARTICIPANTS: Participant[] = [
  {
    id: 1,
    fullName: "Bạn",
    displayName: "you",
    email: "you@example.com",
    phone: "",
    bio: "",
    status: "ENABLED" as any,
    roles: ["USER"],
  },
  {
    id: 2,
    fullName: "Nguyễn Văn A",
    displayName: "an.nguyen",
    email: "an.nguyen@example.com",
    phone: "",
    bio: "",
    status: "ENABLED" as any,
    roles: ["USER"],
  },
];

const NicknameScreen: React.FC = () => {
  const [nicknames, setNicknames] = useState<Record<number, string>>({});
  const [selectedUser, setSelectedUser] = useState<Participant | null>(null);

  const handleOpenNicknameModal = (user: Participant) => {
    setSelectedUser(user);
  };

  const handleCloseNicknameModal = () => {
    setSelectedUser(null);
  };

  const handleSaveNickname = (userId: number, nickname: string) => {
    setNicknames((prev) => ({ ...prev, [userId]: nickname.trim() }));
    setSelectedUser(null);
    // TODO: call API lưu biệt danh
  };

  const renderItem = ({ item }: { item: Participant }) => {
    const nickname = nicknames[item.id];
    const displayName = item.fullName || item.displayName || "User";

    return (
      <TouchableOpacity
        style={styles.row}
        onPress={() => handleOpenNicknameModal(item)}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {(displayName || "U").charAt(0).toUpperCase()}
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>{displayName}</Text>
          {nickname ? (
            <Text style={styles.nicknameText}>Biệt danh: {nickname}</Text>
          ) : (
            <Text style={styles.nicknamePlaceholder}>Chưa đặt biệt danh</Text>
          )}
        </View>

        <Ionicons name="chevron-forward" size={18} color={COLORS.mutedText} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <View style={styles.headerSide}>
          <BackButton />
        </View>
        <View style={styles.headerTitleWrapper}>
          <Text style={styles.headerTitle}>Biệt danh</Text>
        </View>
        <View style={styles.headerSideRight} />
      </View>

      <FlatList
        data={MOCK_PARTICIPANTS}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />

      {selectedUser && (
        <NicknameModal
          visible={!!selectedUser}
          user={selectedUser}
          initialNickname={nicknames[selectedUser.id] || ""}
          onClose={handleCloseNicknameModal}
          onSave={handleSaveNickname}
        />
      )}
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
    flexDirection: "row",
    alignItems: "center",
  },
  headerSide: {},
  headerSideRight: {
    width: 32,
  },
  headerTitleWrapper: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: "500",
    color: COLORS.primaryDarkText,
  },
  nicknameText: {
    fontSize: 13,
    color: COLORS.primaryDarkText,
    marginTop: 2,
  },
  nicknamePlaceholder: {
    fontSize: 13,
    color: COLORS.mutedText,
    marginTop: 2,
  },
});

export default NicknameScreen;
