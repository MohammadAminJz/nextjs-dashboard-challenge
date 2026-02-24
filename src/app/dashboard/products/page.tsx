"use client";

import { useState, useEffect, ChangeEvent } from "react";
import {
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    TableContainer,
    Card,
    CardBody,
    Heading,
    Badge,
    HStack,
    Text,
    Button,
    Input,
    InputGroup,
    InputLeftElement,
    Select,
    Stack,
    FormControl,
    Skeleton,
    SkeletonText,
    useToast,
    Image,
    useColorModeValue,
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import axios from "axios";

interface Product {
    id: number;
    title: string;
    brand: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    thumbnail: string;
    description: string;
}

export default function ProductsPage() {
    const toast = useToast();

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const limit = 10;

    const [searchQuery, setSearchQuery] = useState("");
    const [category, setCategory] = useState("");
    const [categories, setCategories] = useState<string[]>([]);

    // 🎨 Dark / Light colors
    const cardBg = useColorModeValue("white", "gray.800");
    const tableText = useColorModeValue("gray.800", "gray.100");
    const headerBg = useColorModeValue("gray.100", "gray.700");
    const rowHoverBg = useColorModeValue("gray.50", "gray.700");
    const borderColor = useColorModeValue("gray.200", "gray.600");
    const inputBg = useColorModeValue("white", "gray.700");
    const inputText = useColorModeValue("gray.800", "white");
    const placeholderColor = useColorModeValue("gray.400", "gray.500");

    const capitalize = (str: any): string => {
        if (typeof str !== "string" || !str) return "";
        return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, " ");
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axios.get(
                    "https://dummyjson.com/products/categories"
                );
                setCategories(Array.isArray(res.data) ? res.data : []);
            } catch {
                toast({
                    title: "Failed to load categories",
                    status: "error",
                    duration: 4000,
                    isClosable: true,
                });
            }
        };
        fetchCategories();
    }, [toast]);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                let url = `https://dummyjson.com/products?limit=${limit}&skip=${
                    (page - 1) * limit
                }`;

                if (searchQuery.trim()) {
                    url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
                        searchQuery.trim()
                    )}&limit=${limit}&skip=${(page - 1) * limit}`;
                }

                if (category) {
                    url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${
                        (page - 1) * limit
                    }`;
                }

                const res = await axios.get(url);
                setProducts(res.data.products || []);
                setTotal(res.data.total || 0);
            } catch (err: any) {
                toast({
                    title: "Failed to load products",
                    description: err.message,
                    status: "error",
                    duration: 5000,
                    isClosable: true,
                });
                setProducts([]);
                setTotal(0);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [page, searchQuery, category, toast]);

    return (
        <Card bg={cardBg} border="1px solid" borderColor={borderColor}>
            <CardBody>
                <Heading size="md" mb={6} color={tableText}>
                    Products List
                </Heading>

                {/* Filters */}
                <Stack direction={{ base: "column", md: "row" }} spacing={4} mb={6}>
                    <FormControl flex="1">
                        <InputGroup>
                            <InputLeftElement pointerEvents="none">
                                <SearchIcon color={placeholderColor} />
                            </InputLeftElement>
                            <Input
                                placeholder="Search title, brand..."
                                value={searchQuery}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                    setSearchQuery(e.target.value);
                                    setPage(1);
                                }}
                                bg={inputBg}
                                color={inputText}
                                borderColor={borderColor}
                                _placeholder={{ color: placeholderColor }}
                            />
                        </InputGroup>
                    </FormControl>

                    <FormControl w={{ base: "full", md: "220px" }}>
                        <Select
                            placeholder="All Categories"
                            value={category}
                            onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                                setCategory(e.target.value);
                                setPage(1);
                            }}
                            bg={inputBg}
                            color={inputText}
                            borderColor={borderColor}
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {capitalize(cat)}
                                </option>
                            ))}
                        </Select>
                    </FormControl>
                </Stack>

                {/* Table */}
                <TableContainer overflowX="auto">
                    <Table variant="simple" color={tableText}>
                        <Thead bg={headerBg}>
                            <Tr>
                                <Th>Thumbnail</Th>
                                <Th>Title</Th>
                                <Th>Brand</Th>
                                <Th>Category</Th>
                                <Th isNumeric>Price</Th>
                                <Th isNumeric>Rating</Th>
                                <Th isNumeric>Stock</Th>
                            </Tr>
                        </Thead>

                        <Tbody>
                            {loading
                                ? Array(8)
                                    .fill(0)
                                    .map((_, i) => (
                                        <Tr key={i}>
                                            <Td>
                                                <Skeleton boxSize="50px" />
                                            </Td>
                                            <Td>
                                                <SkeletonText noOfLines={2} />
                                            </Td>
                                            <Td>
                                                <Skeleton height="16px" />
                                            </Td>
                                            <Td>
                                                <Skeleton height="20px" />
                                            </Td>
                                            <Td isNumeric>
                                                <Skeleton height="16px" />
                                            </Td>
                                            <Td isNumeric>
                                                <Skeleton height="20px" />
                                            </Td>
                                            <Td isNumeric>
                                                <Skeleton height="16px" />
                                            </Td>
                                        </Tr>
                                    ))
                                : products.map((product) => (
                                    <Tr
                                        key={product.id}
                                        _hover={{ bg: rowHoverBg }}
                                        transition="background 0.2s"
                                    >
                                        <Td>
                                            <Image
                                                src={product.thumbnail}
                                                alt={product.title}
                                                boxSize="50px"
                                                objectFit="cover"
                                                borderRadius="6px"
                                            />
                                        </Td>
                                        <Td fontWeight="medium">
                                            {product.title}
                                        </Td>
                                        <Td>{product.brand || "-"}</Td>
                                        <Td>
                                            <Badge colorScheme="purple">
                                                {product.category}
                                            </Badge>
                                        </Td>
                                        <Td
                                            isNumeric
                                            fontWeight="bold"
                                            color="green.500"
                                        >
                                            ${product.price.toFixed(2)}
                                        </Td>
                                        <Td isNumeric>
                                            <Badge
                                                colorScheme={
                                                    product.rating >= 4.5
                                                        ? "green"
                                                        : "yellow"
                                                }
                                            >
                                                {product.rating.toFixed(1)} ★
                                            </Badge>
                                        </Td>
                                        <Td isNumeric>{product.stock}</Td>
                                    </Tr>
                                ))}
                        </Tbody>
                    </Table>
                </TableContainer>

                {/* Pagination */}
                {total > 0 && (
                    <HStack mt={6} justify="space-between" flexWrap="wrap">
                        <Text fontSize="sm">
                            Showing {products.length} of {total} products
                        </Text>
                        <HStack spacing={2}>
                            <Button
                                size="sm"
                                isDisabled={page === 1}
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                            >
                                Previous
                            </Button>
                            <Text>
                                Page {page} of {Math.ceil(total / limit)}
                            </Text>
                            <Button
                                size="sm"
                                isDisabled={page * limit >= total}
                                onClick={() => setPage((p) => p + 1)}
                            >
                                Next
                            </Button>
                        </HStack>
                    </HStack>
                )}
            </CardBody>
        </Card>
    );
}