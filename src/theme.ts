import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
    initialColorMode: "system",      // ← "system" بهترین گزینه (دنبال سیستم عامل)
    useSystemColorMode: true,        // ← این خط خیلی مهمه
};

const theme = extendTheme({
    config,

    styles: {
        global: {
            body: {
                bg: "gray.50",
                color: "gray.800",
            },
        },
    },

    colors: {
        brand: {
            50: "#e6f3ff",
            100: "#b3d9ff",
            200: "#80bfff",
            300: "#4da6ff",
            400: "#1a8cff",
            500: "#0073e6",
            600: "#005bb5",
            700: "#004080",
            800: "#00264d",
            900: "#001a33",
        },
    },
});

export default theme;