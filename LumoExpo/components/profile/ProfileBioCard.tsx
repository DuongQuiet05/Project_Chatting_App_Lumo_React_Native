import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  bio: string;
  onEditBio: () => void;
};

const ProfileBioCard: React.FC<Props> = ({ bio, onEditBio }) => {
  return (
    <View style={styles.sectionCard}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Biography</Text>
        <TouchableOpacity onPress={onEditBio}>
          <Text style={styles.sectionAction}>Edit</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.bioText}>{bio || "No bio added yet."}</Text>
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  sectionAction: {
    fontSize: 14,
    color: COLORS.primarySoft,
    fontWeight: "500",
  },
  bioText: {
    fontSize: 14,
    color: COLORS.primaryDarkText,
  },
});

export default ProfileBioCard;
