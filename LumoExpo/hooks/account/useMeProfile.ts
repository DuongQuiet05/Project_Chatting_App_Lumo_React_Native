import { getMeProfile } from "@/apis/account.api";
import { MeProfile } from "@/interface/dto/response/account/meProfileResponse";
import { useQuery } from "@tanstack/react-query";

/**
 * Hook to fetch current user profile
 * Uses React Query for caching and automatic refetching
 */
export function useMeProfile() {
  return useQuery<MeProfile, Error>({
    queryKey: ["me-profile"],
    queryFn: getMeProfile,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
    retry: 2,
  });
}
