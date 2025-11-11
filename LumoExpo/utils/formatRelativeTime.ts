import { ConversationSummary } from "@/interface/dto/response/chat/ConversationSummary";
import { PaginatedItems } from "@/interface/dto/response/paginatedItems";
import { AccountStatus } from "@/interface/enum/accountStatus";

// Format kiểu "5 seconds ago", "3 minutes ago", ...
export function formatRelativeTime(dateString: string): string {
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

// Mock fetch: sau này thay bằng axiosInstance gọi API thật
export async function mockFetchConversations(
  page: number,
  size: number,
  filter: string,
  search: string
): Promise<PaginatedItems<ConversationSummary>> {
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
