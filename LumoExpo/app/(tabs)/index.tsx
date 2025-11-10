// app/(tabs)/index.tsx hoặc src/screens/HomeScreen.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { router } from "expo-router";

// Nếu bạn chưa có type PaginationDTO/PaginationResponse thì dùng tạm bản này
type PaginationDTO = {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
};

type PaginationResponse<T> = {
  items: T[];
  pagination: PaginationDTO;
};

// Giống AccountStatus của bạn
type AccountStatus = "ACTIVE" | "BLOCKED" | "NOT_ACTIVATED";

// Conversation summary bên frontend (gợi ý, bạn sửa cho khớp backend nếu khác)
export type ConversationSummary = {
  id: number;
  partner: AccountResponse; // người còn lại trong đoạn chat (1-1)
  lastMessage: string;
  lastMessageAt: string; // ISO string
  unreadCount: number;
};

// Mock fetch: sau này thay bằng axiosInstance gọi API thật
async function mockFetchConversations(
  page: number,
  size: number,
  filter: string,
  search: string
): Promise<PaginationResponse<ConversationSummary>> {
  const totalItems = 37;
  const totalPages = Math.ceil(totalItems / size);
  const start = page * size;
  const end = Math.min(start + size, totalItems);

  const now = new Date();

  const items: ConversationSummary[] = [];

  for (let i = start; i < end; i++) {
    const hoursAgo = i + 1;
    const lastDate = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);

    items.push({
      id: i + 1,
      partner: {
        id: i + 1,
        fullName: `User ${i + 1}`,
        displayName: `user_${i + 1}`,
        email: `user${i + 1}@example.com`,
        phone: "+84 912 345 678",
        bio: i % 2 === 0 ? "This is a short bio." : null,
        status: "ACTIVE" as AccountStatus,
        roles: ["USER"],
      },
      lastMessage:
        i % 3 === 0
          ? "This is the latest message, a bit longer to test ellipsis..."
          : "Latest message.",
      lastMessageAt: lastDate.toISOString(),
      unreadCount: i % 4 === 0 ? 3 : 0,
    });
  }

  let filtered = items;
  if (filter === "unread") {
    filtered = filtered.filter((c) => c.unreadCount > 0);
  }
  if (search.trim()) {
    const query = search.trim().toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.partner.fullName.toLowerCase().includes(query) ||
        c.partner.displayName.toLowerCase().includes(query)
    );
  }

  return {
    items: filtered,
    pagination: {
      currentPage: page,
      pageSize: size,
      totalPages,
      totalItems,
    },
  };
}

// Format kiểu "5 seconds ago", "3 minutes ago", ...
function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();

  if (isNaN(date.getTime())) return "";

  const diffMs = now.getTime() - date.getTime();
  if (diffMs < 0) return "";

  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 10) {
    return "Just now";
  }
  if (diffSeconds < 60) {
    return `${diffSeconds}s ago`;
  }
  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }

  if (diffDays === 1) {
    return "Yesterday";
  }

  if (diffDays < 30) {
    return `${diffDays} days`;
  }

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) {
    return `${diffMonths} mo`;
  }

  const diffYears = Math.floor(diffMonths / 12);
  return `${diffYears} yr`;
}

type FilterKey = "all" | "unread" | "groups" | "pinned";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "pinned", label: "Pinned" },
  { key: "groups", label: "Groups" },
];

const PAGE_SIZE = 10;

const HomeScreen: React.FC = () => {
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // text user đang gõ
  const [searchInput, setSearchInput] = useState("");
  // text đã apply để fetch
  const [search, setSearch] = useState("");

  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const loadConversations = useCallback(
    async (pageToLoad: number, replace = false) => {
      if (pageToLoad === 0) {
        setLoadingInitial(true);
      } else {
        setLoadingMore(true);
      }

      try {
        const res = await mockFetchConversations(
          pageToLoad,
          PAGE_SIZE,
          activeFilter,
          search
        );

        const { items, pagination } = res;

        setHasMore(pageToLoad + 1 < pagination.totalPages);

        if (replace) {
          setConversations(items);
        } else {
          setConversations((prev) =>
            pageToLoad === 0 ? items : [...prev, ...items]
          );
        }

        setPage(pageToLoad);
      } catch (err) {
        console.log("Error fetch conversations:", err);
      } finally {
        setLoadingInitial(false);
        setLoadingMore(false);
        setRefreshing(false);
      }
    },
    [activeFilter, search]
  );

  useEffect(() => {
    loadConversations(0, true);
  }, [loadConversations]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadConversations(0, true);
  };

  const handleLoadMore = () => {
    if (loadingMore || !hasMore) return;
    loadConversations(page + 1);
  };

  const handleChangeFilter = (key: FilterKey) => {
    setActiveFilter(key);
    loadConversations(0, true);
  };

  // apply search khi:
  // - user bấm phím search trên keyboard
  // - input blur (tap ra ngoài)
  const applySearch = () => {
    const trimmed = searchInput.trim();
    if (trimmed === search) return;
    setSearch(trimmed);
  };

  const handleSearchSubmit = () => {
    applySearch();
  };

  const renderFilterChips = () => (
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
            onPress={() => handleChangeFilter(f.key)}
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

  const renderSearchBar = () => (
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
          onSubmitEditing={handleSearchSubmit}
          onBlur={applySearch}
        />
        {searchInput.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              setSearchInput("");
              setSearch("");
            }}
          >
            <Ionicons name="close-circle" size={18} color={COLORS.mutedText} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderConversationItem = ({ item }: { item: ConversationSummary }) => {
    const name = item.partner.fullName || item.partner.displayName || "User";

    const shortMessage =
      item.lastMessage.length > 48
        ? item.lastMessage.slice(0, 48).trim() + "..."
        : item.lastMessage;

    const timeText = formatRelativeTime(item.lastMessageAt);
    const hasUnread = item.unreadCount > 0;

    return (
      <TouchableOpacity
        style={styles.chatCard}
        onPress={() => {
          console.log("Open conversation", item.id);
          router.push("/chat/chat-screen");
        }}
      >
        <View style={styles.avatarWrapper}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {name.charAt(0).toUpperCase()}
            </Text>
          </View>
          {hasUnread && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>
                {item.unreadCount > 9 ? "9+" : item.unreadCount}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.chatInfo}>
          <View style={styles.chatTopRow}>
            <Text style={styles.chatName} numberOfLines={1}>
              {name}
            </Text>
            {timeText ? <Text style={styles.chatTime}>{timeText}</Text> : null}
          </View>

          <View style={styles.chatBottomRow}>
            <Text
              style={[
                styles.chatMessage,
                hasUnread && styles.chatMessageUnread,
              ]}
              numberOfLines={1}
            >
              {shortMessage}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (loadingInitial && !refreshing && conversations.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <View style={styles.header}>
          <View>
            <Text style={styles.appTitle}>Lumo</Text>
            <Text style={styles.appSubtitle}>
              Stay in touch with your world
            </Text>
          </View>
          <View style={styles.headerRightActions}>
            <View style={styles.headerStatusDot} />
            <Text style={styles.headerStatusText}>Online</Text>
          </View>
        </View>

        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appTitle}>Chats</Text>
          <Text style={styles.appSubtitle}>
            Stay in touch with your friends on Lumo
          </Text>
        </View>

        <View style={styles.headerRightActions}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => console.log("Open new chat composer")}
          >
            <Ionicons name="create-outline" size={18} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search + filter cố định phía trên list, không nằm trong FlatList */}
      <View style={styles.topControls}>
        {renderSearchBar()}
        {renderFilterChips()}
      </View>

      {/* List */}
      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderConversationItem}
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

      {/* Empty state overlay */}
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

      {/* Floating New Chat button (optional) */}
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

  topControls: {
    paddingHorizontal: 16,
    paddingBottom: 4,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },

  // search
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

  // filters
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

  // chat item
  chatCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  avatarWrapper: {
    marginRight: 12,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  unreadBadge: {
    position: "absolute",
    right: -2,
    top: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  unreadBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  chatInfo: {
    flex: 1,
  },
  chatTopRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  chatName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  chatTime: {
    fontSize: 11,
    color: COLORS.mutedText,
    marginLeft: 6,
  },
  chatBottomRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  chatMessage: {
    flex: 1,
    fontSize: 13,
    color: COLORS.mutedText,
  },
  chatMessageUnread: {
    fontWeight: "600",
    color: COLORS.primaryDarkText,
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

  headerStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#22C55E",
    marginRight: 6,
  },
  headerStatusText: {
    fontSize: 12,
    color: COLORS.mutedText,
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
});

export default HomeScreen;
