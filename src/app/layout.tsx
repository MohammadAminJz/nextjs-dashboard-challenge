import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ColorModeScript } from "@chakra-ui/react";
import theme from "@/theme"; // مسیر theme خودت
import { Providers } from "./providers"; // ایمپورت جدید

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Dashboard Test",
    description: "Next.js + Chakra UI Test",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
        <head>
            <ColorModeScript initialColorMode={theme.config.initialColorMode} />
        </head>
        <body className={inter.className}>
        <Providers>{children}</Providers>
        </body>
        </html>
    );
}