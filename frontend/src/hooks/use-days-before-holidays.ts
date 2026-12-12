import { apiFetch } from "@/shared/api/fetch";
import { useQuery } from "@tanstack/react-query";

export function useDaysBeforeHolidays() {
    return useQuery({
        queryKey: ["days_before_holidays"],
        queryFn: () => apiFetch<{ days_left: number }>("/days_before_holidays/", { method: "GET" }),
        staleTime: Infinity,
    });
}
