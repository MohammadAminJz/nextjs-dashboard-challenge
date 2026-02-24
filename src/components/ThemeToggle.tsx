// components/ThemeToggle.tsx
"use client";

import { IconButton, useColorMode } from "@chakra-ui/react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
    const { colorMode, toggleColorMode } = useColorMode();

    return (
        <IconButton
            aria-label="تغییر تم"
            icon={colorMode === "light" ? <Moon size={20} /> : <Sun size={20} />}
            onClick={toggleColorMode}
            variant="ghost"
            size="md"
        />
    );
}
