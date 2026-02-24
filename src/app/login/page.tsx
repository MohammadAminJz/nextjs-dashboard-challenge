"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Input,
    VStack,
    Heading,
    useToast,
    useColorModeValue,
} from "@chakra-ui/react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();
    const router = useRouter();
    const toast = useToast();

    // 🎨 رنگ‌های سازگار با دارک / لایت
    const pageBg = useColorModeValue("gray.50", "gray.900");
    const cardBg = useColorModeValue("white", "gray.800");
    const borderColor = useColorModeValue("gray.200", "gray.600");
    const textColor = useColorModeValue("gray.800", "white");

    const inputBg = useColorModeValue("white", "gray.700");
    const inputText = useColorModeValue("gray.800", "white");
    const placeholderColor = useColorModeValue("gray.400", "gray.500");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(username, password);

            toast({
                title: "ورود موفق",
                status: "success",
                duration: 3000,
                isClosable: true,
            });

            router.push("/dashboard");
        } catch (err) {
            toast({
                title: "ورود ناموفق",
                description: "نام کاربری یا رمز عبور اشتباه است",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    };

    return (
        <VStack minH="100vh" justify="center" bg={pageBg} px={4}>
            <Box
                p={8}
                bg={cardBg}
                rounded="xl"
                shadow="lg"
                w="400px"
                border="1px solid"
                borderColor={borderColor}
            >
                <Heading mb={6} textAlign="center" color={textColor}>
                    ورود به داشبورد
                </Heading>

                <form onSubmit={handleSubmit}>
                    <VStack spacing={4}>
                        <FormControl>
                            <FormLabel color={textColor}>نام کاربری</FormLabel>
                            <Input
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="emilys"
                                bg={inputBg}
                                color={inputText}
                                borderColor={borderColor}
                                _placeholder={{ color: placeholderColor }}
                                _focus={{
                                    borderColor: "blue.500",
                                    boxShadow: "outline",
                                }}
                            />
                        </FormControl>

                        <FormControl>
                            <FormLabel color={textColor}>رمز عبور</FormLabel>
                            <Input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="emilyspass"
                                bg={inputBg}
                                color={inputText}
                                borderColor={borderColor}
                                _placeholder={{ color: placeholderColor }}
                                _focus={{
                                    borderColor: "blue.500",
                                    boxShadow: "outline",
                                }}
                            />
                        </FormControl>

                        <Button
                            type="submit"
                            colorScheme="blue"
                            w="full"
                            h="42px"
                        >
                            ورود
                        </Button>
                    </VStack>
                </form>
            </Box>
        </VStack>
    );
}