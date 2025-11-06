import { AccountStatus } from "@/interface/enum/accountStatus";

export type AccountResponse = {
  id: number;
  fullName: string;
  displayName: string;
  email: string;
  phone: string;
  bio: string | null;
  status: AccountStatus;
  roles: string[];
};
