// src/app/(tabs)/index.tsx hoặc tương tự
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { ChatRoomFilter } from "@/apis/chatroom.api";
import ConversationFilterChips from "@/components/conversation/ConversationFilterChips";
import ConversationHeader from "@/components/conversation/ConversationHeader";
import ConversationItem from "@/components/conversation/ConversationItem";
import ConversationSearchBar from "@/components/conversation/ConversationSearchBar";
import { useChatRooms } from "@/hooks/chat/chatroom.hook";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const PAGE_SIZE = 10;

const mapFilterKeyToApi = (key: string): ChatRoomFilter => {
  switch (key) {
    case "unread":
      return "UNREAD";
    case "groups":
      return "GROUP";
    // "pinned" hiện chưa có BE, tạm map về ALL
    case "pinned":
    case "all":
    default:
      return "ALL";
  }
};

const HomeScreen: React.FC = () => {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const apiFilter = mapFilterKeyToApi(activeFilter);

  // Sử dụng hook để fetch chat rooms
  const {
    chatRooms,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
    isRefetching,
  } = useChatRooms({
    keyword: search,
    filter: apiFilter,
    pageSize: PAGE_SIZE,
  });

  const conversations = chatRooms; // giữ tên cũ cho dễ đọc
  const loadingInitial = isLoading;
  const loadingMore = isFetchingNextPage;
  const refreshing = isRefetching;
  const hasMore = hasNextPage;

  const handleRefresh = () => {
    refetch();
  };

  const handleLoadMore = () => {
    if (loadingMore || !hasMore) return;
    fetchNextPage();
  };

  const handleChangeFilter = (key: string) => {
    setActiveFilter(key);
    refetch();
  };

  const applySearch = () => {
    const trimmed = searchInput.trim();
    if (trimmed === search) return;
    setSearch(trimmed);
  };

  const handleSearchSubmit = () => {
    applySearch();
  };

  if (loadingInitial && !refreshing && conversations.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <ConversationHeader
          onNewChat={() => console.log("Open new chat composer")}
        />
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ConversationHeader
        onNewChat={() => console.log("Open new chat composer")}
      />
      <View style={styles.topControls}>
        <ConversationSearchBar
          searchInput={searchInput}
          setSearchInput={setSearchInput}
          onSearchSubmit={handleSearchSubmit}
        />
        <ConversationFilterChips
          activeFilter={activeFilter}
          setActiveFilter={handleChangeFilter}
        />
      </View>

      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ConversationItem
            item={item}
            onPress={() =>
              router.push({
                pathname: "/chat/chat-screen",
                params: {
                  roomId: item.id.toString(),
                  name: item.name,
                  avatarUrl: item.avatarUrl || "",
                  type: item.type,
                },
              })
            }
          />
        )}
        contentContainerStyle={styles.listContent}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footerLoading}>
              <ActivityIndicator size="small" color={COLORS.primary} />
            </View>
          ) : !hasMore && conversations.length > 0 ? (
            <View style={styles.footerEnd}>
              <Text style={styles.footerEndText}>No more conversations</Text>
            </View>
          ) : null
        }
      />

      {!loadingInitial && conversations.length === 0 && (
        <View style={styles.emptyState}>
          <Ionicons
            name="chatbubbles-outline"
            size={40}
            color={COLORS.mutedText}
            style={{ marginBottom: 8 }}
          />
          <Text style={styles.emptyTitle}>No conversations yet</Text>
          <Text style={styles.emptyText}>
            Start a new chat to see it appear here.
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => console.log("Open new chat composer")}
      >
        <Ionicons name="add" size={22} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topControls: {
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyState: {
    position: "absolute",
    bottom: 40,
    left: 32,
    right: 32,
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.mutedText,
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 24,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  footerLoading: {
    paddingVertical: 12,
    alignItems: "center",
  },
  footerEnd: {
    paddingVertical: 12,
    alignItems: "center",
  },
  footerEndText: {
    fontSize: 13,
    color: COLORS.mutedText,
  },
});

export default HomeScreen;
