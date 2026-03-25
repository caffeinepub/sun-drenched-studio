import { useMutation, useQuery } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetWebsiteInfo() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["websiteInfo"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getWebsiteInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      phone,
      message,
    }: {
      name: string;
      email: string;
      phone: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactForm(name, email, phone, message);
    },
  });
}
