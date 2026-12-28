import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiFetch } from "@/shared/api/fetch";
import { clearAccessToken } from "../../model/token-storage";

type LogoutResponce = { success: boolean; message: string };

export function useLogoutMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            return await apiFetch<LogoutResponce>("/user/logout/", { method: "POST" });
        },

        onSuccess: (result: LogoutResponce) => {
            if (result.success) window.location.href = "/auth/login";
        },

        onError: (error) => {
            console.error(error);
        },

        onSettled: () => {
            clearAccessToken();
            queryClient.clear();
        },
    });
}
