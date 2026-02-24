"use client";

import {
    Box,
    Button,
    Checkbox,
    VStack,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    useColorModeValue,
    Text,
    HStack,
    Badge,
} from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";
import { Option } from "@/types";

interface Props {
    options: Option[];
    value: Option[];
    onChange: (value: Option[]) => void;
    placeholder?: string;
}

export default function ChakraMultiSelect({
                                              options,
                                              value,
                                              onChange,
                                              placeholder = "Select genres...",
                                          }: Props) {
    const bg = useColorModeValue("white", "gray.800");
    const borderColor = useColorModeValue("gray.200", "gray.700");
    const textColor = useColorModeValue("gray.800", "white");

    const toggleOption = (option: Option) => {
        const exists = value.find((v) => v.id === option.id);

        if (exists) {
            onChange(value.filter((v) => v.id !== option.id));
        } else {
            onChange([...value, option]);
        }
    };

    return (
        <Box w="380px">
            <Menu closeOnSelect={false} matchWidth>
                <MenuButton
                    as={Button}
                    rightIcon={<ChevronDownIcon />}
                    w="100%"
                    bg={bg}
                    border="1px solid"
                    borderColor={borderColor}
                    textAlign="left"
                    fontWeight="normal"
                    h="42px"
                    color={textColor}
                    _hover={{ bg }}
                    _expanded={{ bg }}
                >
                    {value.length > 0
                        ? `${value.length} selected`
                        : placeholder}
                </MenuButton>

                <MenuList
                    bg={bg}
                    borderColor={borderColor}
                    maxH="250px"
                    overflowY="auto"
                >
                    <VStack align="start" spacing={1} px={2}>
                        {options.map((option) => {
                            const checked = value.some((v) => v.id === option.id);

                            return (
                                <MenuItem
                                    key={option.id}
                                    bg="transparent"
                                    _hover={{ bg: useColorModeValue("blue.50", "gray.700") }}
                                    onClick={() => toggleOption(option)}
                                >
                                    <Checkbox
                                        isChecked={checked}
                                        pointerEvents="none"
                                    >
                                        {option.name}
                                    </Checkbox>
                                </MenuItem>
                            );
                        })}
                    </VStack>
                </MenuList>
            </Menu>

            {/* Chips */}
            {value.length > 0 && (
                <HStack mt={2} spacing={2} flexWrap="wrap">
                    {value.map((item) => (
                        <Badge
                            key={item.id}
                            colorScheme="blue"
                            px={3}
                            py={1}
                            borderRadius="full"
                        >
                            {item.name}
                        </Badge>
                    ))}
                </HStack>
            )}
        </Box>
    );
}