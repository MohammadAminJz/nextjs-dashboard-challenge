"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import {
    Box,
    SimpleGrid,
    Card,
    CardBody,
    Image,
    Heading,
    Text,
    Badge,
    Input,
    HStack,
    Spinner,
    Center,
    Button,
    VStack,
    useToast,
    Flex,
    Skeleton,
    useColorModeValue,
} from "@chakra-ui/react";
import Link from "next/link";
import AdvancedMultiSelect from "@/components/AdvancedMultiSelect";

const API_KEY = process.env.NEXT_PUBLIC_RAWG_API_KEY;

interface Genre {
    id: number;
    name: string;
    slug: string;
}

interface Game {
    id: number;
    name: string;
    background_image: string | null;
    released: string | null;
    rating: number;
    genres: Genre[];
}

type Option = {
    id: number;
    name: string;
};

export default function GamesPage() {
    const toast = useToast();

    const [games, setGames] = useState<Game[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [search, setSearch] = useState("");
    const [selectedGenres, setSelectedGenres] = useState<Option[]>([]);

    const genres: Genre[] = [
        { id: 4, name: "Action", slug: "action" },
        { id: 51, name: "Indie", slug: "indie" },
        { id: 3, name: "Adventure", slug: "adventure" },
        { id: 5, name: "RPG", slug: "role-playing-games-rpg" },
        { id: 10, name: "Strategy", slug: "strategy" },
        { id: 2, name: "Shooter", slug: "shooter" },
        { id: 40, name: "Casual", slug: "casual" },
        { id: 14, name: "Simulation", slug: "simulation" },
        { id: 7, name: "Puzzle", slug: "puzzle" },
        { id: 11, name: "Arcade", slug: "arcade" },
    ];

    const genreOptions: Option[] = genres.map((g) => ({
        id: g.id,
        name: g.name,
    }));

    useEffect(() => {
        if (!API_KEY) {
            toast({
                title: "Error",
                description: "RAWG API key is missing.",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
            setLoading(false);
            return;
        }

        const fetchGames = async () => {
            setLoading(true);
            try {
                let url = `https://api.rawg.io/api/games?key=${API_KEY}&page=${page}&page_size=12&ordering=-released`;

                if (search.trim()) {
                    url += `&search=${encodeURIComponent(search.trim())}`;
                }

                if (selectedGenres.length > 0) {
                    const genreIds = selectedGenres.map((g) => g.id).join(",");
                    url += `&genres=${genreIds}`;
                }

                const res = await axios.get(url);

                setGames(res.data.results || []);
                setTotalPages(Math.ceil(res.data.count / 12) || 1);
            } catch (err: any) {
                console.error("RAWG fetch error:", err);
                toast({
                    title: "Failed to load games",
                    description: err.message || "Please check your connection or API key",
                    status: "error",
                    duration: 6000,
                    isClosable: true,
                });
                setGames([]);
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, [page, search, selectedGenres, toast]);

    // رنگ‌ها با توجه به تم (اینجا مهم است!)
    const pageBg = useColorModeValue("gray.50", "gray.900");
    const cardBg = useColorModeValue("white", "gray.800");
    const textColor = useColorModeValue("gray.800", "gray.100");
    const mutedText = useColorModeValue("gray.600", "gray.400");
    const borderColor = useColorModeValue("gray.200", "gray.700");

    return (
        <Box
            bg={pageBg}
            color={textColor}
            minH="100vh"
            p={{ base: 4, md: 6, lg: 8 }}
        >
            <VStack spacing={8} align="stretch">
                <Heading
                    size="lg"
                    textAlign="center"
                    color={useColorModeValue("blue.600", "blue.300")}
                >
                    Games (RAWG API)
                </Heading>

                {/* فیلترها */}
                <Flex gap={6} align="center" wrap="wrap" justify={{ base: "center", md: "flex-start" }}>
                    <Input
                        placeholder="Search game name..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                        size="md"
                        maxW="380px"
                        bg={cardBg}
                        borderColor={borderColor}
                        _focus={{ borderColor: "blue.500", boxShadow: "outline" }}
                        height="42px"
                        color={textColor}
                    />

                    <AdvancedMultiSelect
                        options={genreOptions}
                        value={selectedGenres}
                        onChange={(value) => {
                            setSelectedGenres(value);
                            setPage(1);
                        }}
                        placeholder="Select genres..."
                    />
                </Flex>

                {/* لیست بازی‌ها */}
                {loading ? (
                    <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
                        {Array(8)
                            .fill(0)
                            .map((_, i) => (
                                <Card key={i} overflow="hidden" borderRadius="lg" bg={cardBg}>
                                    <Skeleton height="200px" borderRadius="lg lg 0 0" />
                                    <CardBody p={4}>
                                        <Skeleton height="20px" width="80%" mb={2} borderRadius="md" />
                                        <Skeleton height="14px" width="60%" mb={3} borderRadius="md" />
                                        <HStack spacing={2}>
                                            <Skeleton height="20px" width="60px" borderRadius="md" />
                                            <Skeleton height="20px" width="50px" borderRadius="md" />
                                        </HStack>
                                    </CardBody>
                                </Card>
                            ))}
                    </SimpleGrid>
                ) : games.length === 0 ? (
                    <Center minH="50vh">
                        <Text fontSize="xl" color={mutedText}>
                            No games found with the selected filters
                        </Text>
                    </Center>
                ) : (
                    <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
                        {games.map((game) => (
                            <Link key={game.id} href={`/dashboard/games/${game.id}`} passHref>
                                <Card
                                    overflow="hidden"
                                    transition="all 0.3s ease"
                                    _hover={{ transform: "translateY(-8px)", shadow: "2xl" }}
                                    cursor="pointer"
                                    bg={cardBg}
                                    borderRadius="lg"
                                    border="1px solid"
                                    borderColor={borderColor}
                                >
                                    <Image
                                        src={game.background_image || "/placeholder-game.jpg"}
                                        alt={game.name}
                                        height="200px"
                                        objectFit="cover"
                                        fallback={<Skeleton height="200px" />}
                                    />
                                    <CardBody p={4}>
                                        <Heading
                                            size="md"
                                            noOfLines={2}
                                            mb={2}
                                            color={textColor}
                                        >
                                            {game.name}
                                        </Heading>

                                        {game.released && (
                                            <Text fontSize="sm" color={mutedText} mb={3}>
                                                Released: {new Date(game.released).toLocaleDateString()}
                                            </Text>
                                        )}

                                        <HStack spacing={2} wrap="wrap">
                                            <Badge
                                                colorScheme="green"
                                                fontSize="sm"
                                                px={2}
                                                py={1}
                                            >
                                                Rating: {game.rating.toFixed(1)}
                                            </Badge>
                                            {game.genres.slice(0, 3).map((g) => (
                                                <Badge
                                                    key={g.id}
                                                    colorScheme="purple"
                                                    variant="subtle"
                                                >
                                                    {g.name}
                                                </Badge>
                                            ))}
                                            {game.genres.length > 3 && (
                                                <Badge colorScheme="gray">+{game.genres.length - 3}</Badge>
                                            )}
                                        </HStack>
                                    </CardBody>
                                </Card>
                            </Link>
                        ))}
                    </SimpleGrid>
                )}

                {/* Pagination */}
                {!loading && totalPages > 1 && (
                    <HStack justify="center" mt={10} spacing={6}>
                        <Button
                            colorScheme="blue"
                            variant="outline"
                            isDisabled={page === 1}
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            px={6}
                        >
                            Previous
                        </Button>

                        <Text fontWeight="bold" fontSize="lg" color={mutedText}>
                            Page {page} of {totalPages}
                        </Text>

                        <Button
                            colorScheme="blue"
                            variant="outline"
                            isDisabled={page === totalPages}
                            onClick={() => setPage((p) => p + 1)}
                            px={6}
                        >
                            Next
                        </Button>
                    </HStack>
                )}
            </VStack>
        </Box>
    );
}