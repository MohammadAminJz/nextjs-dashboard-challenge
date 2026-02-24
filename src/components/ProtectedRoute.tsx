"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Center, Spinner } from "@chakra-ui/react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // فقط وقتی loading تموم شد چک کن
        if (!loading && !user) {
            router.replace("/login"); // replace بهتره تا history کثیف نشه
        }
    }, [loading, user, router]);

    if (loading) {
        return (
            <Center minH="100vh">
                <Spinner size="xl" thickness="4px" speed="0.65s" emptyColor="gray.200" color="blue.500" />
            </Center>
        );
    }

    // اگر کاربر لاگین نکرده، چیزی نشون نده (redirect در useEffect انجام می‌شه)
    if (!user) {
        return null;
    }

    return <>{children}</>;
}