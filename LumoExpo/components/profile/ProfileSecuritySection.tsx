// src/components/profile/ProfileSecuritySection.tsx
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  onPressChangePassword: () => void;
};

const ProfileSecuritySection: React.FC<Props> = ({ onPressChangePassword }) => {
  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Security</Text>

      <TouchableOpacity style={styles.listItem} onPress={onPressChangePassword}>
        <View style={styles.listItemLeft}>
          <View style={[styles.iconCircle, { backgroundColor: "#FDE7E7" }]}>
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={COLORS.danger}
            />
          </View>
          <View>
            <Text style={styles.listItemTitle}>Change Password</Text>
            <Text style={styles.listItemSubtitle}>
              Update your password regularly for better security.
            </Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={COLORS.mutedText} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionCard: {
    padding: 16,
    borderRadius: 18,
    backgroundColor: COLORS.card,
    marginBottom: 12,
    shadowColor: "#000000",
    shadowOpacity: 0.02,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
    marginBottom: 8,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  listItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  listItemTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.primaryDarkText,
  },
  listItemSubtitle: {
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
  },
});

export default ProfileSecuritySection;
