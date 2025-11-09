import { getMeProfile } from "@/apis/account.api";
import { MeProfile } from "@/interface/dto/response/account/meProfileResponse";
import { useQuery } from "@tanstack/react-query";

export function useMeProfile() {
  const query = useQuery<MeProfile>({
    queryKey: ["meProfile"],
    queryFn: getMeProfile,
  });

  return query;
}
