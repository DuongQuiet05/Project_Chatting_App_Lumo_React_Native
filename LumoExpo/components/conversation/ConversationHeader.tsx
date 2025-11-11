import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ConversationHeader: React.FC<{ onNewChat: () => void }> = ({
  onNewChat,
}) => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.appTitle}>Chats</Text>
        <Text style={styles.appSubtitle}>
          Stay in touch with your friends on Lumo
        </Text>
      </View>
      <View style={styles.headerRightActions}>
        <TouchableOpacity style={styles.iconButton} onPress={onNewChat}>
          <Ionicons name="create-outline" size={18} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  appTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.primaryDarkText,
  },
  appSubtitle: {
    fontSize: 13,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  headerRightActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
});

export default ConversationHeader;
