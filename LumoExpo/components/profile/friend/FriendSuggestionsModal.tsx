import { useSendFriendRequest } from "@/hooks/friendship/friendship.hooks";
import { useFriendSuggestions } from "@/hooks/friendship/friendSuggestions.hooks";
import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

type Props = {
  visible: boolean;
  onClose: () => void;
  keyword?: string; // nếu sau này muốn search suggestion
};

function getAvatarLetter(friend: AccountResponse): string {
  const name = friend.fullName || friend.displayName || "U";
  return name.charAt(0).toUpperCase();
}

const FriendSuggestionsModal: React.FC<Props> = ({
  visible,
  onClose,
  keyword,
}) => {
  const {
    suggestions,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useFriendSuggestions({
    keyword,
    pageSize: 10,
    enabled: visible,
  });

  const { sendFriendRequest, isPending: isSendingGlobal } =
    useSendFriendRequest();

  // lưu những thằng đã gửi request thành công
  const [requestedIds, setRequestedIds] = useState<number[]>([]);
  // id đang gửi (để show loading đúng nút)
  const [sendingId, setSendingId] = useState<number | null>(null);

  // Mỗi lần mở modal lại thì reset state + refetch
  useEffect(() => {
    if (visible) {
      setRequestedIds([]);
      setSendingId(null);
      refetch();
    }
  }, [visible, refetch]);

  const handleAddFriendPress = async (user: AccountResponse) => {
    if (requestedIds.includes(user.id)) return; // đã gửi rồi thì thôi

    try {
      setSendingId(user.id);
      await sendFriendRequest({ receiverAccountId: user.id });

      // mark là đã gửi
      setRequestedIds((prev) =>
        prev.includes(user.id) ? prev : [...prev, user.id]
      );
    } catch (e) {
      console.warn("Send friend request failed", e);
      // TODO: nếu bạn có toast -> show ở đây
    } finally {
      setSendingId((current) => (current === user.id ? null : current));
    }
  };

  const handleEndReached = () => {
    if (!visible) return;
    if (!hasNextPage) return;
    if (isFetchingNextPage) return;

    fetchNextPage();
  };

  const renderFooter = () => {
    if (isFetchingNextPage) {
      return (
        <View style={styles.footerContainer}>
          <ActivityIndicator size="small" />
        </View>
      );
    }

    if (!hasNextPage && suggestions.length > 0) {
      return (
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>You’ve seen all suggestions.</Text>
        </View>
      );
    }

    return null;
  };

  const renderSuggestionItem = ({ item }: { item: AccountResponse }) => {
    const name = item.displayName || item.fullName || "User";
    const username = item.email ? `@${item.email.split("@")[0]}` : "";

    const isRequested = requestedIds.includes(item.id);
    const isSendingThis = sendingId === item.id;

    return (
      <View style={styles.friendItem}>
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{getAvatarLetter(item)}</Text>
          </View>
        </View>

        {/* Info */}
        <View style={styles.friendInfo}>
          <Text style={styles.friendName} numberOfLines={1}>
            {name}
          </Text>
          {username ? (
            <Text style={styles.friendUsername} numberOfLines={1}>
              {username}
            </Text>
          ) : null}
        </View>

        {/* Add friend / Requested button */}
        <TouchableOpacity
          style={[
            styles.addFriendSuggestionButton,
            (isRequested || isSendingThis) &&
              styles.addFriendSuggestionButtonDisabled,
          ]}
          disabled={isRequested || isSendingThis || isSendingGlobal}
          onPress={() => handleAddFriendPress(item)}
        >
          {isSendingThis ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : isRequested ? (
            <Text style={styles.addFriendSuggestionText}>Requested</Text>
          ) : (
            <>
              <Ionicons
                name="person-add-outline"
                size={16}
                color="#FFFFFF"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.addFriendSuggestionText}>Add friend</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  const renderBody = () => {
    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" />
          <Text style={styles.loadingText}>Loading suggestions...</Text>
        </View>
      );
    }

    if (!isLoading && suggestions.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No suggestions available.</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={suggestions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderSuggestionItem}
        showsVerticalScrollIndicator={false}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.2}
        ListFooterComponent={renderFooter}
      />
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      {/* overlay click to close */}
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalOverlay} />
      </TouchableWithoutFeedback>

      {/* modal card occupies about 3/4 screen */}
      <View style={styles.centerWrapper}>
        <Pressable style={styles.modalCard}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Friend suggestions</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Ionicons
                name="close-outline"
                size={22}
                color={COLORS.primaryDarkText}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>
            People you may know based on mutual friends and recent activity.
          </Text>

          {renderBody()}
        </Pressable>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  centerWrapper: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  modalCard: {
    width: "100%",
    height: "75%", // ~ 3/4 màn hình
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primaryDarkText,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.mutedText,
    marginBottom: 8,
  },

  list: {
    flex: 1,
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 8,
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

  addFriendSuggestionButton: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 999,
    backgroundColor: "#000000",
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 8,
  },
  addFriendSuggestionButtonDisabled: {
    backgroundColor: "#999999",
  },
  addFriendSuggestionText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },

  emptyContainer: {
    flex: 1,
    paddingVertical: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.mutedText,
  },

  footerContainer: {
    paddingVertical: 12,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: COLORS.mutedText,
  },

  loadingContainer: {
    flex: 1,
    paddingVertical: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 8,
    fontSize: 13,
    color: COLORS.mutedText,
  },
});

export default FriendSuggestionsModal;
