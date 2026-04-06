import React from "react";
import { HStack, VStack, Text, Box } from "@chakra-ui/react";

const Stat = ({ label, value, accent }) => (
  <VStack spacing={0} align="flex-start">
    <Text
      fontFamily="heading"
      fontWeight="800"
      fontSize="2xl"
      color={accent ? "brand.400" : "white"}
      lineHeight={1}
    >
      {value}
    </Text>
    <Text fontSize="2xs" color="whiteAlpha.400" fontFamily="mono" letterSpacing="0.12em" textTransform="uppercase">
      {label}
    </Text>
  </VStack>
);

const StatsBar = ({ total, filtered }) => {
  return (
    <HStack
      spacing={6}
      bg="dark.500"
      border="1px solid"
      borderColor="whiteAlpha.80"
      borderRadius="xl"
      px={5}
      py={3}
    >
      <Stat label="Total Users" value={total} />
      <Box w="1px" h="32px" bg="whiteAlpha.100" />
      <Stat label="Showing" value={filtered} accent />
    </HStack>
  );
};

export default StatsBar;
