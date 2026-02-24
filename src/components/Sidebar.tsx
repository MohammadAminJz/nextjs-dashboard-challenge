"use client";

import {
    Box,
    VStack,
    Icon,
    Text,
    Divider,
    Button,
    useColorModeValue,
    Link as ChakraLink,
} from "@chakra-ui/react";
import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    Gamepad2,
    LogOut,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";

interface NavItem {
    label: string;
    href: string;
    icon: any;
}

const navItems: NavItem[] = [
    { label: "داشبورد", href: "/dashboard", icon: LayoutDashboard },
    { label: "کاربران", href: "/dashboard/users", icon: Users },
    { label: "محصولات", href: "/dashboard/products", icon: ShoppingBag },
    { label: "بازی‌ها", href: "/dashboard/games", icon: Gamepad2 },
];

type SidebarProps = {
    onClose?: () => void;
    variant?: "full" | "mini";
};

export default function Sidebar({ onClose, variant = "full" }: SidebarProps) {
    const pathname = usePathname();
    const { logout } = useAuth();

    const isMini = variant === "mini";

    // رنگ‌ها با توجه به تم
    const sidebarBg = useColorModeValue("white", "gray.800");
    const borderColor = useColorModeValue("gray.200", "gray.700");
    const textColor = useColorModeValue("gray.700", "gray.200");           // روشن در دارک
    const activeBg = useColorModeValue("blue.50", "blue.900");
    const activeText = useColorModeValue("blue.600", "blue.200");
    const hoverBg = useColorModeValue("gray.100", "gray.700");
    const hoverText = useColorModeValue("blue.600", "black");             // سیاه موقع هاور در دارک

    return (
        <Box
            bg={sidebarBg}
            w={isMini ? "80px" : "260px"}
            minH="100vh"
            borderRight="1px solid"
            borderColor={borderColor}
            py={6}
            px={isMini ? 2 : 4}
            color={textColor}                     // رنگ پایه متن → در دارک روشن
            transition="all 0.2s"
        >
            {/* عنوان یا لوگو - فقط در حالت full */}
            {!isMini && (
                <Text
                    fontSize="2xl"
                    fontWeight="bold"
                    color={useColorModeValue("blue.600", "blue.300")}
                    mb={10}
                    textAlign="center"
                >
                    Dashboard
                </Text>
            )}

            <VStack align="stretch" spacing={2}>
                {navItems.map((item) => {
                    const isActive =
                        pathname === item.href || pathname.startsWith(`${item.href}/`);

                    return (
                        <ChakraLink
                            key={item.href}
                            href={item.href}
                            onClick={onClose}
                            textDecoration="none"
                            _hover={{ textDecoration: "none" }}
                        >
                            <Box
                                display="flex"
                                alignItems="center"
                                p={3}
                                borderRadius="md"
                                bg={isActive ? activeBg : "transparent"}
                                color={isActive ? activeText : textColor}
                                _hover={{
                                    bg: hoverBg,
                                    color: hoverText,           // سیاه در دارک موقع هاور
                                }}
                                transition="all 0.2s"
                                cursor="pointer"
                            >
                                <Icon as={item.icon} boxSize={6} mr={isMini ? 0 : 4} />
                                {!isMini && (
                                    <Text fontWeight={isActive ? "bold" : "medium"}>
                                        {item.label}
                                    </Text>
                                )}
                            </Box>
                        </ChakraLink>
                    );
                })}
            </VStack>

            <Box mt="auto" pt={6}>
                <Divider borderColor={borderColor} />
                <ThemeToggle />               {/* ← اینجا اضافه کن */}
                <Button
                    variant="ghost"
                    colorScheme="red"
                    leftIcon={<LogOut size={18} />}
                    mt={4}
                    w="full"
                    justifyContent={isMini ? "center" : "flex-start"}
                    onClick={logout}
                    color={useColorModeValue("red.600", "red.300")}
                    _hover={{
                        bg: useColorModeValue("red.50", "red.900"),
                    }}
                >
                    {!isMini && "خروج"}
                </Button>
            </Box>
        </Box>
    );
}