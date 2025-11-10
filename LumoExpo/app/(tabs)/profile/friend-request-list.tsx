import { FriendRequestItemResponse } from "@/apis/friendship.api";
import BackButton from "@/components/ui/BackButton";
import {
  useAcceptFriendRequest,
  useFriendRequests,
  useRejectFriendRequest,
} from "@/hooks/friendship/friendship.hooks";
import { PROFILE_COLORS as COLORS } from "@/theme/profileTheme";
import { router } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

function getAvatarLetter(name: string | undefined | null) {
  if (!name || name.length === 0) return "U";
  return name.charAt(0).toUpperCase();
}

export default function FriendRequestsScreen() {
  const {
    friendRequests,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useFriendRequests();

  const { mutateAsync: accept, isPending: isAccepting } =
    useAcceptFriendRequest();

  const { mutateAsync: reject, isPending: isRejecting } =
    useRejectFriendRequest();

  const handleAccept = async (item: FriendRequestItemResponse) => {
    try {
      await accept(item.senderId);
      await refetch();
      Toast.show({
        type: "success",
        text1: "Friend request accepted",
        text2: `${
          item.senderDisplayName || item.senderFullName
        } is now your friend.`,
      });
    } catch (e: any) {
      console.log("ACCEPT ERROR >>>", e?.response?.data ?? e);
      Toast.show({
        type: "error",
        text1: "Failed to accept request",
        text2: e?.response?.data?.message || "Something went wrong.",
      });
    }
  };

  const handleDecline = async (item: FriendRequestItemResponse) => {
    try {
      await reject(item.senderId);
      await refetch();
      Toast.show({
        type: "info",
        text1: "Request declined",
        text2: `${
          item.senderDisplayName || item.senderFullName
        } has been declined.`,
      });
    } catch (e: any) {
      console.log("REJECT ERROR >>>", e?.response?.data ?? e);
      Toast.show({
        type: "error",
        text1: "Failed to decline",
        text2: e?.response?.data?.message || "Please try again.",
      });
    }
  };

  const renderRequestItem = ({ item }: { item: FriendRequestItemResponse }) => {
    const name = item.senderDisplayName || item.senderFullName || "Unknown";
    const username = item.senderFullName
      ? `@${item.senderFullName.replace(/\s+/g, "").toLowerCase()}`
      : "";

    const isProcessing = isAccepting || isRejecting;

    return (
      <View style={styles.friendItem}>
        {/* Avatar */}
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{getAvatarLetter(name)}</Text>
        </View>

        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text style={styles.friendName} numberOfLines={1}>
            {name}
          </Text>
          {!!username && (
            <Text style={styles.friendUsername} numberOfLines={1}>
              {username}
            </Text>
          )}
          {/* Nếu muốn show thêm:
          <Text style={styles.friendBio} numberOfLines={1}>
            {item.senderBio}
          </Text>
          */}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.btn, styles.accept]}
            onPress={() => handleAccept(item)}
            disabled={isProcessing}
          >
            {isAccepting ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.acceptText}>Accept</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.decline]}
            onPress={() => handleDecline(item)}
            disabled={isProcessing}
          >
            {isRejecting ? (
              <ActivityIndicator size="small" color={COLORS.primaryDarkText} />
            ) : (
              <Text style={styles.declineText}>Decline</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.title}>Friend requests</Text>
        <Button
          title="test"
          onPress={() => router.push("/profile/test")}
        ></Button>
      </View>

      {isLoading ? (
        <ActivityIndicator style={{ marginTop: 30 }} />
      ) : friendRequests.length > 0 ? (
        <FlatList
          data={friendRequests}
          renderItem={renderRequestItem}
          keyExtractor={(i) => i.senderId.toString()} // 👈 key đúng
          onEndReached={() => hasNextPage && fetchNextPage()}
          onEndReachedThreshold={0.2}
          ListFooterComponent={
            isFetchingNextPage ? (
              <ActivityIndicator style={{ marginVertical: 12 }} />
            ) : null
          }
        />
      ) : (
        <View style={styles.empty}>
          <Text>No new friend requests</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  title: {
    flex: 1,
    textAlign: "center",
    fontWeight: "600",
    fontSize: 18,
  },
  friendItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    marginHorizontal: 12,
    marginBottom: 8,
    padding: 10,
    borderRadius: 12,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#fff", fontWeight: "600" },
  friendName: { fontSize: 15, fontWeight: "600" },
  friendUsername: { fontSize: 13, color: COLORS.mutedText },
  // friendBio: { fontSize: 12, color: COLORS.mutedText, marginTop: 2 },
  actions: { flexDirection: "row", alignItems: "center", marginLeft: 6 },
  btn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  accept: { backgroundColor: COLORS.primary },
  decline: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginLeft: 6,
  },
  acceptText: { color: "#fff", fontWeight: "600" },
  declineText: { color: COLORS.primaryDarkText },
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
});
