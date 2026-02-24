"use client";

import { useState } from "react";
import {
    Box,
    Flex,
    IconButton,
    useDisclosure,
    Drawer,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
    useBreakpointValue,
    Text,
} from "@chakra-ui/react";
import { Menu } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const isMobile = useBreakpointValue({ base: true, md: false }) ?? false;

    return (
        <ProtectedRoute>
            <Flex minH="100vh" direction="column">
                {/* هدر ثابت فقط در موبایل – جلوی overlap را می‌گیرد */}
                {isMobile && (
                    <Box
                        position="fixed"
                        top={0}
                        left={0}
                        right={0}
                        height="56px"
                        bg="white"
                        zIndex={30}
                        px={4}
                        display="flex"
                        alignItems="center"
                        justifyContent="flex-start"
                        boxShadow="sm"
                        _dark={{ bg: "gray.800", boxShadow: "dark-lg" }}
                    >
                        <IconButton
                            aria-label="باز کردن منو"
                            icon={<Menu size={24} />}
                            variant="ghost"
                            colorScheme="blue"
                            onClick={onOpen}
                            size="lg"
                        />

                    </Box>
                )}

                <Flex flex={1}>
                    {/* سایدبار دسکتاپ – فقط در md به بالا */}
                    <Box
                        display={{ base: "none", md: "block" }}
                        position="fixed"
                        top={0}
                        left={0}
                        height="100vh"
                        zIndex={10}
                        bg="white"
                        shadow="sm"
                        overflowY="auto"
                    >
                        <Sidebar variant="full" />
                    </Box>

                    {/* محتوای اصلی – با فاصله مناسب از بالا در موبایل */}
                    <Box
                        flex={1}
                        // فاصله از چپ فقط در دسکتاپ
                        ml={{ base: 0, md: "260px" }}
                        // فاصله از بالا فقط در موبایل (به اندازه هدر)
                        pt={{ base: "56px", md: 0 }}
                        bg="gray.50"
                        minH="100vh"
                        overflowX="hidden"
                    >
                        <Box
                            p={{ base: 4, md: 6, lg: 8 }}
                            maxW="container.xl"
                            mx="auto"
                            w="full"
                        >
                            {children}
                        </Box>
                    </Box>
                </Flex>

                {/* Drawer برای موبایل */}
                <Drawer
                    placement="left"
                    onClose={onClose}
                    isOpen={isOpen}
                    size="xs"
                >
                    <DrawerOverlay />
                    <DrawerContent>
                        <DrawerCloseButton zIndex={10} />
                        <Sidebar onClose={onClose} variant="full" />
                    </DrawerContent>
                </Drawer>
            </Flex>
        </ProtectedRoute>
    );
}