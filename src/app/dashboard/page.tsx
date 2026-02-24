"use client";

import {
    Box,
    SimpleGrid,
    Heading,
    Text,
    Flex,
    Stat,
    StatLabel,
    StatNumber,
    StatHelpText,
    StatArrow,
    Icon,
    Button,
    HStack,
    VStack,
    Divider,
    useColorModeValue,
} from "@chakra-ui/react";
import {
    Users,
    ShoppingBag,
    Gamepad2,
    TrendingUp,
    ArrowRight,
    PlusCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

// ────────────────────────────────────────────────
// Interfaces
// ────────────────────────────────────────────────

interface DashboardStats {
    users: {
        total: number;
        newToday: number;
    };
    products: {
        total: number;
        lowStock: number;
    };
    games: {
        total: number;
        highRated: number;
    };
}

interface StatCardProps {
    title: string;
    value: string;
    help?: string;
    icon: LucideIcon;
    color: string;
    change: number;
}

interface ActivityItemProps {
    text: string;
    time: string;
}

interface QuickLinkProps {
    title: string;
    href: string;
    icon: LucideIcon;
}

// ────────────────────────────────────────────────
// Main Component
// ────────────────────────────────────────────────

export default function DashboardOverview() {
    const [stats, setStats] = useState<DashboardStats>({
        users: { total: 0, newToday: 0 },
        products: { total: 0, lowStock: 0 },
        games: { total: 0, highRated: 0 },
    });

    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const usersRes = await axios.get("https://dummyjson.com/users?limit=0");
                const totalUsers = usersRes.data.total || 0;

                const productsRes = await axios.get("https://dummyjson.com/products?limit=0");
                const totalProducts = productsRes.data.total || 0;
                const lowStock =
                    productsRes.data.products?.filter((p: { stock: number }) => p.stock < 10)
                        .length || 0;

                const gamesRes = await axios.get(
                    `https://api.rawg.io/api/games?key=${process.env.NEXT_PUBLIC_RAWG_API_KEY}&page_size=1`
                );
                const totalGamesEstimate = gamesRes.data.count || 0;

                setStats({
                    users: { total: totalUsers, newToday: Math.floor(totalUsers * 0.03) },
                    products: { total: totalProducts, lowStock },
                    games: { total: totalGamesEstimate, highRated: 124 },
                });
            } catch (err) {
                console.error("Error fetching dashboard stats:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const pageBg = useColorModeValue("gray.50", "gray.900");
    const cardBg = useColorModeValue("white", "gray.800");
    const textColor = useColorModeValue("gray.800", "gray.100");
    const mutedText = useColorModeValue("gray.600", "gray.400");
    const headingColor = useColorModeValue("blue.600", "blue.300");

    if (loading) {
        return (
            <Box textAlign="center" py={20} bg={pageBg} minH="100vh">
                <Text color={mutedText}>در حال بارگذاری آمار...</Text>
            </Box>
        );
    }

    return (
        <Box
            bg={pageBg}
            color={textColor}
            minH="100vh"
            p={{ base: 4, md: 6, lg: 8 }}
            maxW="1400px"
            mx="auto"
        >
            {/* خوش آمدگویی */}
            <Flex
                direction={{ base: "column", md: "row" }}
                justify="space-between"
                align="center"
                mb={10}
                gap={6}
            >
                <VStack align="start" spacing={2}>
                    <Heading size={{ base: "2xl", md: "3xl" }} color={headingColor}>
                        داشبورد مدیریتی
                    </Heading>
                    <Text fontSize="lg" color={mutedText}>
                        نمای کلی کاربران • محصولات • بازی‌ها — {new Date().toLocaleDateString("fa-IR")}
                    </Text>
                </VStack>

                <HStack spacing={4} flexWrap="wrap">
                    <Button leftIcon={<PlusCircle />} colorScheme="blue">
                        افزودن مورد جدید
                    </Button>
                    <Button variant="outline" rightIcon={<ArrowRight />}>
                        گزارش کامل
                    </Button>
                </HStack>
            </Flex>

            {/* کارت‌های آماری */}
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={6} mb={12}>
                <DashboardStatCard
                    title="کل کاربران"
                    value={stats.users.total.toLocaleString("en-US")}
                    help={`${stats.users.newToday.toLocaleString("en-US")} کاربر جدید امروز`}
                    icon={Users}
                    color="blue"
                    change={3.2}
                />

                <DashboardStatCard
                    title="محصولات ثبت شده"
                    value={stats.products.total.toLocaleString("en-US")}
                    help={`${stats.products.lowStock.toLocaleString("en-US")} محصول با موجودی کم`}
                    icon={ShoppingBag}
                    color="green"
                    change={-1.8}
                />

                <DashboardStatCard
                    title="بازی‌های موجود"
                    value={stats.games.total.toLocaleString("en-US")}
                    help={`${stats.games.highRated.toLocaleString("en-US")}+ بازی با امتیاز بالای ۴.۵`}
                    icon={Gamepad2}
                    color="purple"
                    change={5.4}
                />

                <DashboardStatCard
                    title="رشد کلی"
                    value="+4.1%"
                    help="نسبت به هفته گذشته"
                    icon={TrendingUp}
                    color="orange"
                    change={4.1}
                />
            </SimpleGrid>

            {/* فعالیت اخیر + دسترسی سریع */}
            <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={8}>
                <Box
                    bg={cardBg}
                    p={6}
                    borderRadius="xl"
                    shadow="md"
                    borderWidth="1px"
                    borderColor={useColorModeValue("gray.200", "gray.700")}
                >
                    <Heading size="md" mb={4} color={textColor}>
                        فعالیت اخیر
                    </Heading>
                    <VStack mt={4} spacing={3} align="stretch">
                        <ActivityItem text="کاربر جدید: Sophia Brown" time="۱۲ دقیقه پیش" />
                        <ActivityItem text="محصول با موجودی کم: iPhone 14" time="۴۱ دقیقه پیش" />
                        <ActivityItem text="بازی پرامتیاز: Elden Ring" time="۲ ساعت پیش" />
                    </VStack>
                </Box>

                <Box
                    bg={cardBg}
                    p={6}
                    borderRadius="xl"
                    shadow="md"
                    borderWidth="1px"
                    borderColor={useColorModeValue("gray.200", "gray.700")}
                >
                    <Heading size="md" mb={6} color={textColor}>
                        دسترسی سریع
                    </Heading>
                    <SimpleGrid columns={2} spacing={4}>
                        <QuickLink title="لیست کاربران" href="/dashboard/users" icon={Users} />
                        <QuickLink title="لیست محصولات" href="/dashboard/products" icon={ShoppingBag} />
                        <QuickLink title="بازی‌ها (RAWG)" href="/dashboard/games" icon={Gamepad2} />
                        <QuickLink title="گزارش‌گیری" href="#" icon={TrendingUp} />
                    </SimpleGrid>
                </Box>
            </SimpleGrid>
        </Box>
    );
}

// ────────────────────────────────────────────────
// Helper Components
// ────────────────────────────────────────────────

function DashboardStatCard({
                               title,
                               value,
                               help,
                               icon: Icon,
                               color,
                               change,
                           }: StatCardProps) {
    const isPositive = change >= 0;
    const cardBg = useColorModeValue("white", "gray.800");
    const titleColor = useColorModeValue("gray.500", "gray.400");
    const numberColor = useColorModeValue("gray.900", "white");
    const helpColor = useColorModeValue("gray.600", "gray.400");

    return (
        <Box
            bg={cardBg}
            p={6}
            borderRadius="xl"
            shadow="md"
            borderWidth="1px"
            borderColor={useColorModeValue("gray.200", "gray.700")}
        >
            <Flex justify="space-between" align="center">
                <Stat>
                    <StatLabel color={titleColor}>{title}</StatLabel>
                    <StatNumber fontSize="2.5rem" color={numberColor}>
                        {value}
                    </StatNumber>
                    <StatHelpText color={helpColor}>
                        <StatArrow type={isPositive ? "increase" : "decrease"} />
                        {Math.abs(change)}% {help && ` • ${help}`}
                    </StatHelpText>
                </Stat>
                <Icon size={40} color={`${color}.500`} opacity={0.85} />
            </Flex>
        </Box>
    );
}

function ActivityItem({ text, time }: ActivityItemProps) {
    return (
        <Flex justify="space-between" fontSize="sm">
            <Text>{text}</Text>
            <Text color={useColorModeValue("gray.500", "gray.400")}>{time}</Text>
        </Flex>
    );
}

function QuickLink({ title, href, icon: Icon }: QuickLinkProps) {
    return (
        <Button
            as="a"
            href={href}
            variant="outline"
            leftIcon={<Icon size={20} />}
            justifyContent="flex-start"
            h="auto"
            py={4}
            px={5}
            whiteSpace="normal"
            colorScheme="blue"
            borderColor={useColorModeValue("gray.300", "gray.600")}
            _hover={{
                bg: useColorModeValue("gray.50", "gray.700"),
            }}
        >
            {title}
        </Button>
    );
}