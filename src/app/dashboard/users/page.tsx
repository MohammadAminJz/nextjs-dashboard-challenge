"use client";

import { useEffect, useState, ChangeEvent } from "react";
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
    Spinner,
    Center,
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
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import axios from "axios";

interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    age: number;
    gender: string;
    phone: string;
    username: string;
}

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const limit = 10;

    const [searchQuery, setSearchQuery] = useState("");
    const [genderFilter, setGenderFilter] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            try {
                let url = `https://dummyjson.com/users?limit=${limit}&skip=${(page - 1) * limit}`;

                if (searchQuery.trim()) {
                    url += `&q=${encodeURIComponent(searchQuery.trim())}`;
                }

                const res = await axios.get(url);
                let filteredUsers = res.data.users;

                if (genderFilter) {
                    filteredUsers = filteredUsers.filter(
                        (u: User) => u.gender === genderFilter
                    );
                }

                setUsers(filteredUsers);
                setTotal(res.data.total);
            } catch (err) {
                console.error("Error fetching users", err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [page, searchQuery, genderFilter]);

    const totalPages = Math.ceil(total / limit);

    if (loading) {
        return (
            <Center h="50vh">
                <Spinner size="xl" />
            </Center>
        );
    }

    return (
        <Card dir="ltr">
            <CardBody>
                <Heading size="md" mb={6}>
                    Users List
                </Heading>

                <Stack direction={{ base: "column", md: "row" }} spacing={4} mb={6}>
                    <FormControl flex="1">
                        <InputGroup>
                            <InputLeftElement pointerEvents="none">
                                <SearchIcon color="gray.300" />
                            </InputLeftElement>
                            <Input
                                placeholder="Search name, email, username..."
                                value={searchQuery}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                    setSearchQuery(e.target.value);
                                    setPage(1);
                                }}
                            />
                        </InputGroup>
                    </FormControl>

                    <FormControl w={{ base: "full", md: "200px" }}>
                        <Select
                            placeholder="Gender"
                            value={genderFilter}
                            onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                                setGenderFilter(e.target.value);
                                setPage(1);
                            }}
                        >
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </Select>
                    </FormControl>
                </Stack>

                <TableContainer>
                    <Table variant="simple">
                        <Thead>
                            <Tr>
                                <Th textAlign="left">Full Name</Th>
                                <Th textAlign="left">Email</Th>
                                <Th textAlign="left">Age</Th>
                                <Th textAlign="left">Gender</Th>
                                <Th textAlign="left">Phone</Th>
                            </Tr>
                        </Thead>
                        <Tbody>
                            {users.length === 0 ? (
                                <Tr>
                                    <Td colSpan={5} textAlign="center">
                                        No results found
                                    </Td>
                                </Tr>
                            ) : (
                                users.map((user) => (
                                    <Tr key={user.id}>
                                        <Td>{`${user.firstName} ${user.lastName}`}</Td>
                                        <Td>{user.email}</Td>
                                        <Td>{user.age}</Td>
                                        <Td>
                                            <Badge
                                                colorScheme={
                                                    user.gender === "male" ? "blue" : "pink"
                                                }
                                            >
                                                {user.gender}
                                            </Badge>
                                        </Td>
                                        <Td>{user.phone}</Td>
                                    </Tr>
                                ))
                            )}
                        </Tbody>
                    </Table>
                </TableContainer>

                {total > 0 && (
                    <HStack mt={6} justify="space-between">
                        <Text fontSize="sm">
                            Showing {users.length} of {total} users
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
                                Page {page} of {totalPages}
                            </Text>

                            <Button
                                size="sm"
                                isDisabled={page === totalPages}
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