// FriendListScreen.tsx
import FriendSuggestionsModal from "@/components/profile/friend/FriendSuggestionsModal";
import BackButton from "@/components/ui/BackButton";
import { useFriendsList } from "@/hooks/friendship/friendship.hooks";
import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Feather, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type FriendSection = {
  title: string;
  data: AccountResponse[];
};

function getAvatarLetter(friend: AccountResponse): string {
  const name = friend.fullName || friend.displayName || "U";
  return name.charAt(0).toUpperCase();
}

// Chỉ group theo chữ cái đầu, không filter/search nữa
function buildFriendSections(friends: AccountResponse[]): FriendSection[] {
  const sorted = [...friends].sort((a, b) => {
    const nameA = (a.fullName || a.displayName || "").toLowerCase();
    const nameB = (b.fullName || b.displayName || "").toLowerCase();
    if (nameA < nameB) return -1;
    if (nameA > nameB) return 1;
    return 0;
  });

  const map = new Map<string, AccountResponse[]>();

  for (const friend of sorted) {
    const baseName = friend.fullName || friend.displayName || "";
    let firstChar = baseName.charAt(0).toUpperCase();

    if (!firstChar || !firstChar.match(/[A-ZÀ-Ỵ]/i)) {
      firstChar = "#";
    }

    if (!map.has(firstChar)) {
      map.set(firstChar, []);
    }
    map.get(firstChar)!.push(friend);
  }

  const sections: FriendSection[] = Array.from(map.entries())
    .sort((a, b) => {
      if (a[0] === "#") return 1;
      if (b[0] === "#") return -1;
      return a[0].localeCompare(b[0]);
    })
    .map(([title, data]) => ({ title, data }));

  return sections;
}

const FriendListScreen: React.FC = () => {
  // searchInput: text user gõ
  const [searchInput, setSearchInput] = useState("");
  // keyword: text thực sự dùng để gọi API
  const [keyword, setKeyword] = useState<string | undefined>(undefined);
  const [isSuggestionModalVisible, setSuggestionModalVisible] = useState(false);

  const handleOpenSuggestions = () => {
    setSuggestionModalVisible(true);
  };
  const handleCloseSuggestions = () => {
    setSuggestionModalVisible(false);
  };

  const {
    friends,
    isLoading,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useFriendsList({
    keyword,
    pageSize: 10,
  });

  const sections = useMemo(() => buildFriendSections(friends), [friends]);

  const handleSubmitSearch = () => {
    const trimmed = searchInput.trim();
    if (trimmed.length === 0) {
      setKeyword(undefined);
    } else {
      setKeyword(trimmed);
    }
    refetch();
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setKeyword(undefined);
    refetch();
  };

  const handleLoadMore = () => {
    if (!hasNextPage || isFetchingNextPage || isLoading) return;
    fetchNextPage();
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerSide}>
        <BackButton />
      </View>

      <View style={styles.headerTitleWrapper}>
        <Text style={styles.headerTitle}>Friends</Text>
      </View>

      <View style={styles.headerSideRight}>
        <TouchableOpacity
          onPress={handleOpenSuggestions}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Feather name="plus-circle" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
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
          placeholder="Find your friends..."
          placeholderTextColor={COLORS.mutedText}
          value={searchInput}
          onChangeText={setSearchInput}
          returnKeyType="search"
          onSubmitEditing={handleSubmitSearch}
        />
        {searchInput.length > 0 && (
          <TouchableOpacity onPress={handleClearSearch}>
            <Ionicons name="close-circle" size={18} color={COLORS.mutedText} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderSectionHeader = ({ section }: { section: FriendSection }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
    </View>
  );

  const renderItem = ({ item }: { item: AccountResponse }) => {
    const name = item.displayName || item.fullName || "User";
    const username = item.email ? `@${item.email.split("@")[0]}` : "";

    return (
      <View style={styles.friendItem}>
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{getAvatarLetter(item)}</Text>
          </View>
        </View>

        {/* Info */}
        <TouchableOpacity
          onPress={() => router.push("/profile/conversation-info")}
          style={styles.friendInfo}
        >
          <Text style={styles.friendName} numberOfLines={1}>
            {name}
          </Text>
          {username ? (
            <Text style={styles.friendUsername} numberOfLines={1}>
              {username}
            </Text>
          ) : null}
        </TouchableOpacity>

        {/* Actions */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => {
              // TODO: điều hướng đến màn hình call
              console.log("Call friend", item.id);
            }}
          >
            <Ionicons name="call-outline" size={18} color={COLORS.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => {
              // TODO: điều hướng đến màn hình chat với user này
              console.log("Chat with friend", item.id);
            }}
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={18}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderEmpty = () => {
    // Nếu đang loading lần đầu thì show spinner
    if (isLoading || isFetching) {
      return (
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="small" />
        </View>
      );
    }

    // Không có bạn nào
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>You dont have any friends yet.</Text>
        <TouchableOpacity
          style={styles.addFriendButton}
          onPress={handleOpenSuggestions}
        >
          <Text style={styles.addFriendButtonText}>Add friend</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderFooter = () => {
    if (isFetchingNextPage) {
      return (
        <View style={styles.footerContainer}>
          <ActivityIndicator size="small" />
        </View>
      );
    }

    if (!hasNextPage && friends.length > 0) {
      return (
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>You have reached the end.</Text>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      {renderHeader()}
      {renderSearchBar()}

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={true}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
      />

      <FriendSuggestionsModal
        visible={isSuggestionModalVisible}
        onClose={handleCloseSuggestions}
      />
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
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  headerSide: {},
  headerSideRight: {
    width: 32,
    alignItems: "flex-end",
  },
  headerTitleWrapper: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
    textAlign: "center",
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 4,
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
  listContent: {
    paddingHorizontal: 8,
    paddingBottom: 24,
    flexGrow: 1,
  },
  sectionHeader: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: COLORS.background,
  },
  sectionHeaderText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.mutedText,
  },
  friendItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    marginBottom: 4,
  },
  avatarContainer: {
    marginRight: 10,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  friendUsername: {
    fontSize: 13,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  iconButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginLeft: 6,
  },
  emptyContainer: {
    paddingTop: 40,
    paddingHorizontal: 32,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.mutedText,
    textAlign: "center",
    marginBottom: 16,
  },
  addFriendButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#000000",
  },
  addFriendButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  footerContainer: {
    paddingVertical: 16,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: COLORS.mutedText,
  },
});

export default FriendListScreen;
