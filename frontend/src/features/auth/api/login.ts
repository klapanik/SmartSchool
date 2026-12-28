import type { LoginFormType } from "@/features/auth/ui/LoginForm/zod";
import { apiFetch } from "@/shared/api/fetch";

export type LoginResponce = { access: string; message?: string; success: boolean };

export async function handleLogin(data: LoginFormType) {
    const requestBody = {
        email: data.email,
        password: data.password,
    };

    const result = await apiFetch<LoginResponce>("/user/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
    });

    return result;
}
