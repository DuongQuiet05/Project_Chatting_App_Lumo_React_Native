import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

type Props = {
  visible: boolean;
  selectedEmoji: string;
  onClose: () => void;
  onSelectEmoji: (emoji: string) => void;
};

const EMOJI_LIST = [
  "😀",
  "😂",
  "🤣",
  "😍",
  "🥰",
  "😊",
  "👍",
  "👎",
  "🔥",
  "❤️",
  "💔",
  "😎",
  "🤯",
  "😭",
  "😡",
  "🤔",
  "😴",
  "🤝",
];

const QuickReactionModal: React.FC<Props> = ({
  visible,
  selectedEmoji,
  onClose,
  onSelectEmoji,
}) => {
  const [search, setSearch] = useState("");

  const filtered = EMOJI_LIST.filter((e) => e.includes(search.trim() || e)); // emoji system nên filter đơn giản

  const handleSelect = (emoji: string) => {
    onSelectEmoji(emoji);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>

      <View style={styles.centerWrapper}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Chọn cảm xúc nhanh</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons
                name="close-outline"
                size={22}
                color={COLORS.primaryDarkText}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.currentText}>
            Cảm xúc hiện tại:{" "}
            <Text style={styles.currentEmoji}>{selectedEmoji}</Text>
          </Text>

          <View style={styles.searchBox}>
            <Ionicons
              name="search-outline"
              size={18}
              color={COLORS.mutedText}
              style={{ marginRight: 6 }}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Tìm kiếm emoji..."
              placeholderTextColor={COLORS.mutedText}
              value={search}
              onChangeText={setSearch}
              // user tự chuyển sang bàn phím emoji trên máy
            />
          </View>

          <FlatList
            data={filtered}
            keyExtractor={(item, index) => item + index}
            numColumns={6}
            contentContainerStyle={styles.emojiGrid}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.emojiItem}
                onPress={() => handleSelect(item)}
              >
                <Text style={styles.emojiText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  centerWrapper: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxHeight: "70%",
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  currentText: {
    fontSize: 13,
    color: COLORS.mutedText,
    marginBottom: 8,
  },
  currentEmoji: {
    fontSize: 18,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.primaryDarkText,
  },
  emojiGrid: {
    paddingTop: 4,
  },
  emojiItem: {
    width: "16.6%",
    alignItems: "center",
    paddingVertical: 8,
  },
  emojiText: {
    fontSize: 24,
  },
});

export default QuickReactionModal;
