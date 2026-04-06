import React from "react";
import {
  Box,
  Flex,
  Avatar,
  Text,
  Badge,
  Button,
  Tooltip,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const UserCard = ({ user, onDelete, index }) => {
  const fullName = `${user.firstName} ${user.lastName}`;
  const companyName = user.company?.name || "—";
  const role = user.role || user.company?.title || "—";
  const country = user.address?.country || "—";

  return (
    <MotionBox
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, scale: 0.95 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.5) }}
      layout
      bg="dark.500"
      border="1px solid"
      borderColor={user.isStatic ? "brand.800" : "whiteAlpha.80"}
      borderRadius="xl"
      p={4}
      position="relative"
      overflow="hidden"
      _hover={{
        borderColor: user.isStatic ? "brand.500" : "whiteAlpha.200",
        bg: "dark.400",
        transform: "translateY(-2px)",
        boxShadow: user.isStatic
          ? "0 8px 30px rgba(0,255,142,0.12)"
          : "0 8px 30px rgba(0,0,0,0.4)",
      }}
      transition="all 0.2s ease"
    >
      {/* Static badge glow */}
      {user.isStatic && (
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          h="2px"
          bg="linear-gradient(90deg, transparent, #00ff8e, transparent)"
        />
      )}

      <Flex justify="space-between" align="flex-start" gap={3}>
        <Flex gap={3} align="center" flex={1} minW={0}>
          <Avatar
            src={user.image}
            name={fullName}
            size="md"
            border="2px solid"
            borderColor={user.isStatic ? "brand.600" : "whiteAlpha.200"}
            flexShrink={0}
          />
          <VStack align="flex-start" spacing={0.5} minW={0} flex={1}>
            <Flex align="center" gap={2} w="100%" flexWrap="wrap">
              <Text
                fontFamily="heading"
                fontWeight="700"
                fontSize="sm"
                color="white"
                noOfLines={1}
              >
                {fullName}
              </Text>
              {user.isStatic && (
                <Badge
                  colorScheme="green"
                  variant="subtle"
                  fontSize="2xs"
                  fontFamily="mono"
                  letterSpacing="0.1em"
                >
                  NEW
                </Badge>
              )}
            </Flex>
            <Text
              fontSize="xs"
              color="brand.400"
              fontFamily="mono"
              noOfLines={1}
            >
              {role}
            </Text>
          </VStack>
        </Flex>

        <Tooltip label="Remove user" placement="left" hasArrow>
          <Button
            variant="danger"
            size="xs"
            onClick={() => onDelete(user.id)}
            flexShrink={0}
            px={2}
            h="24px"
          >
            ✕
          </Button>
        </Tooltip>
      </Flex>

      <Box mt={3} pt={3} borderTop="1px solid" borderColor="whiteAlpha.60">
        <HStack spacing={4} flexWrap="wrap">
          <VStack align="flex-start" spacing={0} flex={1} minW="120px">
            <Text fontSize="2xs" color="whiteAlpha.500" fontFamily="mono" letterSpacing="0.1em" textTransform="uppercase">
              Company
            </Text>
            <Text fontSize="xs" color="whiteAlpha.800" noOfLines={1}>
              {companyName}
            </Text>
          </VStack>
          <VStack align="flex-start" spacing={0} flex={1} minW="80px">
            <Text fontSize="2xs" color="whiteAlpha.500" fontFamily="mono" letterSpacing="0.1em" textTransform="uppercase">
              Country
            </Text>
            <Text fontSize="xs" color="whiteAlpha.800">
              {country}
            </Text>
          </VStack>
        </HStack>
      </Box>
    </MotionBox>
  );
};

export default React.memo(UserCard);
