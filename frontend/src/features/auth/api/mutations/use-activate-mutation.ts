import { useMutation } from "@tanstack/react-query";

import { handleUserActivation } from "../activate-user";

export function useActivateMutation() {
    return useMutation({
        mutationFn: handleUserActivation,

        onSuccess: (result) => {
            console.log(result);
            // Soon toaster will be added
        },

        onError: (error) => {
            console.error(error);
        },
    });
}
