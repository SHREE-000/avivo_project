import React from "react";
import { VStack, Text, Box } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const EmptyState = ({ query }) => (
  <MotionBox
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.4 }}
    textAlign="center"
    py={20}
    px={8}
  >
    <Text fontSize="4xl" mb={4}>
      {query ? "🔍" : "👤"}
    </Text>
    <Text fontFamily="heading" fontWeight="700" fontSize="xl" color="whiteAlpha.700" mb={2}>
      {query ? "No users found" : "No users loaded"}
    </Text>
    <Text fontSize="sm" color="whiteAlpha.400" fontFamily="mono">
      {query
        ? `No results for "${query}" — try a different search term`
        : "Click Refresh to load users from the API"}
    </Text>
  </MotionBox>
);

export default EmptyState;
