import type { ActivationFormType } from "@/features/auth/ui/ActivationForm/zod";
import { apiFetch } from "@/shared/api/fetch";

export async function handleUserActivation(data: ActivationFormType) {
    const requestBody = {
        code: data.code,
        email: data.email,
        password: data.password,
    };

    const result = await apiFetch("/user/activate/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
    });

    return result;
}
