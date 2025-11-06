// src/components/profile/ProfileActivitySection.tsx
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  onPressFriends?: () => void;
  onPressPosts?: () => void;
  onPressPrivacy?: () => void;
  onPressFriendRequests?: () => void;
  onPressBlacklist?: () => void;
};

const ProfileActivitySection: React.FC<Props> = ({
  onPressFriends,
  onPressPosts,
  onPressPrivacy,
  onPressFriendRequests,
  onPressBlacklist,
}) => {
  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Activity & Privacy</Text>

      {/* Friends List */}
      <TouchableOpacity style={styles.listItem} onPress={onPressFriends}>
        <View style={styles.listItemLeft}>
          <View
            style={[styles.iconCircle, { backgroundColor: COLORS.badgeBg }]}
          >
            <Ionicons name="people-outline" size={18} color={COLORS.primary} />
          </View>
          <View>
            <Text style={styles.listItemTitle}>Friends List</Text>
            <Text style={styles.listItemSubtitle}>
              View and manage your friends.
            </Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={COLORS.mutedText} />
      </TouchableOpacity>

      {/* Friend Requests */}
      <TouchableOpacity style={styles.listItem} onPress={onPressFriendRequests}>
        <View style={styles.listItemLeft}>
          <View style={[styles.iconCircle, { backgroundColor: "#EAFBF1" }]}>
            <Ionicons
              name="person-add-outline"
              size={18}
              color={COLORS.primary}
            />
          </View>
          <View>
            <Text style={styles.listItemTitle}>Friend Requests</Text>
            <Text style={styles.listItemSubtitle}>
              Review and respond to new requests.
            </Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={COLORS.mutedText} />
      </TouchableOpacity>

      {/* Blocklist / Blacklist */}
      <TouchableOpacity style={styles.listItem} onPress={onPressBlacklist}>
        <View style={styles.listItemLeft}>
          <View style={[styles.iconCircle, { backgroundColor: "#FFECEC" }]}>
            <Ionicons
              name="ban-outline"
              size={18}
              color={COLORS.danger || COLORS.primary}
            />
          </View>
          <View>
            <Text style={styles.listItemTitle}>Blocked Users</Text>
            <Text style={styles.listItemSubtitle}>
              Manage accounts you&apos;ve blocked.
            </Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={COLORS.mutedText} />
      </TouchableOpacity>

      {/* My Posts */}
      <TouchableOpacity style={styles.listItem} onPress={onPressPosts}>
        <View style={styles.listItemLeft}>
          <View style={[styles.iconCircle, { backgroundColor: "#E6F3FF" }]}>
            <Ionicons
              name="albums-outline"
              size={18}
              color={COLORS.primarySoft}
            />
          </View>
          <View>
            <Text style={styles.listItemTitle}>My Posts</Text>
            <Text style={styles.listItemSubtitle}>
              Your shared updates, statuses, and memories.
            </Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={COLORS.mutedText} />
      </TouchableOpacity>

      {/* Privacy Settings */}
      <TouchableOpacity style={styles.listItem} onPress={onPressPrivacy}>
        <View style={styles.listItemLeft}>
          <View style={[styles.iconCircle, { backgroundColor: "#F4F0FF" }]}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color={COLORS.primary}
            />
          </View>
          <View>
            <Text style={styles.listItemTitle}>Privacy Settings</Text>
            <Text style={styles.listItemSubtitle}>
              Control who can see your info and contact you.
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
    marginRight: 20,
  },
});

export default ProfileActivitySection;
