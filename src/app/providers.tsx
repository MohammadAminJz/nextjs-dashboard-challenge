"use client";

import { CacheProvider } from "@chakra-ui/next-js";
import { ChakraProvider } from "@chakra-ui/react";
import { AuthProvider } from "@/context/AuthContext"; // اگر این client-side هست
import theme from "@/theme"; // مسیر theme خودت

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <CacheProvider>
            <ChakraProvider theme={theme}>
                <AuthProvider>{children}</AuthProvider>
            </ChakraProvider>
        </CacheProvider>
    );
}