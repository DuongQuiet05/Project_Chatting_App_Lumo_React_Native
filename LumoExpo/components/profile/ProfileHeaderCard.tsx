import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  fullName: string;
  displayName: string;
  avatarUrl: string | null;
  onEditName: () => void;
  onEditAvatar: () => void;
};

const ProfileHeaderCard: React.FC<Props> = ({
  fullName,
  displayName,
  avatarUrl,
  onEditName,
  onEditAvatar,
}) => {
  const renderAvatar = () => {
    if (avatarUrl) {
      return (
        <Image
          source={{ uri: avatarUrl }}
          style={styles.avatarImage}
          resizeMode="cover"
        />
      );
    }
    return (
      <View style={styles.avatarPlaceholder}>
        <Text style={styles.avatarPlaceholderText}>
          {fullName ? displayName.charAt(0).toUpperCase() : "?"}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.profileCard}>
      <View style={styles.avatarContainer}>
        {renderAvatar()}
        <TouchableOpacity
          style={styles.avatarEditButton}
          onPress={onEditAvatar}
        >
          <Ionicons name="camera" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      <View style={styles.nameContainer}>
        <View style={styles.nameRow}>
          <Text style={styles.fullName} numberOfLines={1}>
            {displayName}
          </Text>
          <TouchableOpacity onPress={onEditName}>
            <Ionicons
              name="pencil-outline"
              size={18}
              color={COLORS.primarySoft}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.statusRow}>
          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>Online</Text>
          </View>
          <Text style={styles.subtitleText}>
            Lumo is crafted by{" "}
            <Text style={{ fontWeight: "600" }}>Le Duong</Text>
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  profileCard: {
    flexDirection: "row",
    padding: 16,
    marginTop: 8,
    marginBottom: 12,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    shadowColor: "#000000",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatarImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  avatarPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarPlaceholderText: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  avatarEditButton: {
    position: "absolute",
    bottom: 20,
    right: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.card,
  },
  nameContainer: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  fullName: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  displayName: {
    fontSize: 14,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  statusRow: {
    marginTop: 8,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: COLORS.badgeBg,
    marginBottom: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#3CD37F",
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: COLORS.primaryDarkText,
    fontWeight: "500",
  },
  subtitleText: {
    fontSize: 12,
    color: COLORS.mutedText,
  },
});

export default ProfileHeaderCard;
