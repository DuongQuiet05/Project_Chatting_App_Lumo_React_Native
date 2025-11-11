import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

const ConversationSearchBar: React.FC<{
  searchInput: string;
  setSearchInput: (text: string) => void;
  onSearchSubmit: () => void;
}> = ({ searchInput, setSearchInput, onSearchSubmit }) => {
  return (
    <View style={styles.searchContainer}>
      <View style={styles.searchInner}>
        <Ionicons
          name="search-outline"
          size={18}
          color={COLORS.mutedText}
          style={{ marginRight: 6 }}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or username..."
          placeholderTextColor={COLORS.mutedText}
          value={searchInput}
          onChangeText={setSearchInput}
          returnKeyType="search"
          onSubmitEditing={onSearchSubmit}
        />
        {searchInput.length > 0 && (
          <TouchableOpacity onPress={() => setSearchInput("")}>
            <Ionicons name="close-circle" size={18} color={COLORS.mutedText} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    marginTop: 4,
    marginBottom: 6,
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
});

export default ConversationSearchBar;
