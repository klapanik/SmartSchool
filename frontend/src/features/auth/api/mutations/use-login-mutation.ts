import { useMutation } from "@tanstack/react-query";

import { handleLogin, type LoginResponce } from "../login";
import { setAccessToken } from "../../model/token-storage";

export function useLoginMutation() {
    return useMutation({
        mutationFn: handleLogin,

        onSuccess: (result: LoginResponce) => {
            if (result.access) setAccessToken(result.access);
            if (result.success) window.location.href = "/home";
        },

        onError: (error) => {
            console.error(error);
        }
    });
}
