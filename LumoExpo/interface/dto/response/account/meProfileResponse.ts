import { AccountStatus } from "@/interface/enum/accountStatus";
import { PresenceStatus } from "@/interface/enum/presenceStatus";

export type MeProfile = {
  id: number;
  fullName: string;
  displayName: string;
  email: string | null;
  phone: string;
  avatarUrl: string | null;
  bio: string | null;
  status: AccountStatus; // hoặc string
  presenceStatus: PresenceStatus | null; // hoặc string | null
  lastOnlineAt: string | null;
  phoneVerified: boolean;
  emailVerified: boolean;
  createdAt: string;
  roles: string[];
};
