// src/components/profile/ProfileStatsRow.tsx
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  friendsCount: number;
  pendingRequests: number;
  postsCount: number;
};

const ProfileStatsRow: React.FC<Props> = ({
  friendsCount,
  pendingRequests,
  postsCount,
}) => {
  return (
    <View style={styles.statsRow}>
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{friendsCount}</Text>
        <Text style={styles.statLabel}>Friends</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{pendingRequests}</Text>
        <Text style={styles.statLabel}>Friend Requests</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{postsCount}</Text>
        <Text style={styles.statLabel}>Posts</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.02,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
    textAlign: "center",
  },
});

export default ProfileStatsRow;
