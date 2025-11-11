import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ConversationFilterChips: React.FC<{
  activeFilter: string;
  setActiveFilter: (key: string) => void;
}> = ({ activeFilter, setActiveFilter }) => {
  const FILTERS = [
    { key: "all", label: "All" },
    { key: "unread", label: "Unread" },
    { key: "pinned", label: "Pinned" },
    { key: "groups", label: "Groups" },
  ];

  return (
    <View style={styles.filterRow}>
      {FILTERS.map((f) => {
        const isActive = activeFilter === f.key;
        let iconName: keyof typeof Ionicons.glyphMap | undefined;
        if (f.key === "all") iconName = "chatbubbles-outline";
        if (f.key === "unread") iconName = "mail-unread-outline";
        if (f.key === "pinned") iconName = "star-outline";
        if (f.key === "groups") iconName = "people-outline";

        return (
          <TouchableOpacity
            key={f.key}
            style={[styles.filterChip, isActive && styles.filterChipActive]}
            onPress={() => setActiveFilter(f.key)}
          >
            {iconName && (
              <Ionicons
                name={iconName}
                size={14}
                color={isActive ? "#FFFFFF" : COLORS.mutedText}
                style={{ marginRight: 4 }}
              />
            )}
            <Text
              style={[
                styles.filterChipText,
                isActive && styles.filterChipTextActive,
              ]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  filterRow: {
    flexDirection: "row",
    marginBottom: 4,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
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
});

export default ConversationFilterChips;
