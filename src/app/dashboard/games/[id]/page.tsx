"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import {
    Box,
    Heading,
    Text,
    Image,
    Badge,
    HStack,
    VStack,
    Spinner,
    Center,
    Link as ChakraLink,
    SimpleGrid,
    Divider,
    useToast,
    Button,
    Skeleton
} from "@chakra-ui/react";
import { ExternalLinkIcon } from "@chakra-ui/icons";

const API_KEY = process.env.NEXT_PUBLIC_RAWG_API_KEY;

interface GameDetail {
    id: number;
    name: string;
    background_image: string | null;
    description_raw: string | null;
    released: string | null;
    rating: number;
    ratings_count: number;
    metacritic: number | null;
    platforms: { platform: { name: string } }[];
    genres: { name: string }[];
    developers: { name: string }[];
    publishers: { name: string }[];
    website: string | null;
    playtime: number;
}

export default function GameDetailPage({ params }: { params: { id: string } }) {
    const { id } = params;
    const toast = useToast();

    const [game, setGame] = useState<GameDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!API_KEY) {
            toast({
                title: "Error",
                description: "RAWG API key is missing.",
                status: "error",
            });
            setLoading(false);
            return;
        }

        const fetchGameDetail = async () => {
            setLoading(true);
            try {
                const url = `https://api.rawg.io/api/games/${id}?key=${API_KEY}`;
                const res = await axios.get(url);
                setGame(res.data);
            } catch (err: any) {
                console.error("Game detail fetch error:", err);
                toast({
                    title: "Failed to load game details",
                    description: "Please try again later",
                    status: "error",
                    duration: 5000,
                    isClosable: true,
                });
            } finally {
                setLoading(false);
            }
        };

        fetchGameDetail();
    }, [id, toast]);

    if (loading) {
        return (
            <Center minH="80vh">
                <Spinner size="xl" thickness="4px" color="blue.500" />
            </Center>
        );
    }

    if (!game) {
        return (
            <Center minH="80vh">
                <Text fontSize="xl" color="gray.500">
                    Game not found
                </Text>
            </Center>
        );
    }

    return (
        <Box dir="ltr" p={6} maxW="1200px" mx="auto">
            <VStack spacing={8} align="stretch">
                <Heading size="2xl" textAlign="center">
                    {game.name}
                </Heading>

                <Image
                    src={game.background_image || "https://placehold.co/1200x400/png?text=No+Image"}
                    alt={game.name}
                    borderRadius="lg"
                    objectFit="cover"
                    height="400px"
                    width="100%"
                    fallback={<Skeleton height="400px" borderRadius="lg" />}
                />

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
                    <VStack align="stretch" spacing={6}>
                        {game.description_raw && (
                            <Box>
                                <Heading size="md" mb={3}>About</Heading>
                                <Text whiteSpace="pre-wrap" lineHeight="tall">
                                    {game.description_raw}
                                </Text>
                            </Box>
                        )}

                        {game.website && (
                            <ChakraLink href={game.website} isExternal color="blue.500" fontWeight="medium">
                                Official Website <ExternalLinkIcon mx="2px" />
                            </ChakraLink>
                        )}
                    </VStack>

                    <Box bg="gray.50" p={6} borderRadius="lg">
                        <VStack align="stretch" spacing={4}>
                            <HStack justify="space-between">
                                <Text fontWeight="bold">Release Date:</Text>
                                <Text>{game.released || "N/A"}</Text>
                            </HStack>

                            <HStack justify="space-between">
                                <Text fontWeight="bold">Rating:</Text>
                                <Badge colorScheme="green" fontSize="md" px={3} py={1}>
                                    {game.rating.toFixed(1)} / 5 ({game.ratings_count} ratings)
                                </Badge>
                            </HStack>

                            {game.metacritic && (
                                <HStack justify="space-between">
                                    <Text fontWeight="bold">Metacritic:</Text>
                                    <Badge colorScheme={game.metacritic >= 80 ? "green" : game.metacritic >= 60 ? "yellow" : "red"} fontSize="md">
                                        {game.metacritic}
                                    </Badge>
                                </HStack>
                            )}

                            <Divider />

                            <VStack align="stretch">
                                <Text fontWeight="bold">Platforms:</Text>
                                <HStack wrap="wrap">
                                    {game.platforms.map((p) => (
                                        <Badge key={p.platform.name} colorScheme="purple" variant="subtle">
                                            {p.platform.name}
                                        </Badge>
                                    ))}
                                </HStack>
                            </VStack>

                            <VStack align="stretch">
                                <Text fontWeight="bold">Genres:</Text>
                                <HStack wrap="wrap">
                                    {game.genres.map((g) => (
                                        <Badge key={g.name} colorScheme="teal" variant="subtle">
                                            {g.name}
                                        </Badge>
                                    ))}
                                </HStack>
                            </VStack>

                            {game.playtime > 0 && (
                                <HStack justify="space-between">
                                    <Text fontWeight="bold">Average Playtime:</Text>
                                    <Text>{game.playtime} hours</Text>
                                </HStack>
                            )}
                        </VStack>
                    </Box>
                </SimpleGrid>

                <Center>
                    <Button colorScheme="blue" size="lg" onClick={() => window.history.back()}>
                        Back to Games List
                    </Button>
                </Center>
            </VStack>
        </Box>
    );
}