import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
    RouterProvider,
} from "react-router-dom";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { RootLayout } from "@/layouts/RootLayout";
import { AuthLayout } from "@/layouts/AuthLayout";

import { MainPage } from "@/pages/MainPage";
import { QuartersPage } from "@/pages/QuartersPage";
import { SchedulePage } from "@/pages/SchedulePage";
import { AnalyticsPage } from "@/pages/AnalyticsPage";
import { GradesPage } from "@/pages/GradesPage";

import { ActivationForm } from "@/features/auth/ui/ActivationForm/ActivationForm";
import { LoginForm } from "@/features/auth/ui/LoginForm/LoginForm";

import { SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            gcTime: 10 * 60 * 1000,
        },

        mutations: {
            retry: false,
        },
    },
});

export function App() {
    const routes = createRoutesFromElements(
        <>
            <Route path="/" element={<RootLayout />}>
                <Route index element={<MainPage />} />
                <Route path="/home" element={<MainPage />} />
                <Route path="/schedule" element={<SchedulePage />} />
                <Route path="/grades" element={<GradesPage />} />
                <Route path="/quarters" element={<QuartersPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
            </Route>

            <Route path="/auth" element={<AuthLayout />}>
                <Route path="/auth/activate" element={<ActivationForm />} />
                <Route path="/auth/login" element={<LoginForm />} />
            </Route>
        </>,
    );

    const router = createBrowserRouter(routes);

    return (
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <SidebarProvider>
                    <RouterProvider router={router} />
                    <Toaster />
                    <ReactQueryDevtools initialIsOpen={false} />
                </SidebarProvider>
            </TooltipProvider>
        </QueryClientProvider>
    );
}
