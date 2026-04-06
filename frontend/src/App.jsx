import React from "react";
import {
  Box,
  Flex,
  Text,
  Button,
  SimpleGrid,
  Spinner,
  HStack,
  VStack,
  Tooltip,
  useToast,
} from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";

import { useUsers } from "./hooks/useUsers";
import { useSearch } from "./hooks/useSearch";
import UserCard from "./components/UserCard";
import SearchBar from "./components/SearchBar";
import StatsBar from "./components/StatsBar";
import EmptyState from "./components/EmptyState";
import ErrorBanner from "./components/ErrorBanner";

const MotionBox = motion(Box);

const RefreshIcon = ({ spinning }) => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    style={{
      display: "inline-block",
      animation: spinning ? "spin 1s linear infinite" : "none",
    }}
  >
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
);

const PlusIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

function App() {
  const { users, loading, error, refresh, addUser, deleteUser } = useUsers();
  const { query, setQuery, filtered } = useSearch(users);
  const toast = useToast();

  const handleAddUser = () => {
    addUser();
    toast({
      title: "User added",
      description: "A static user has been added to the list.",
      status: "success",
      duration: 2500,
      isClosable: true,
      position: "bottom-right",
    });
  };

  const handleDelete = (id) => {
    deleteUser(id);
    toast({
      title: "User removed",
      status: "info",
      duration: 1500,
      isClosable: true,
      position: "bottom-right",
    });
  };

  return (
    <Box minH="100vh" bg="#05050a" position="relative" overflow="hidden">
      {/* Background grid */}
      <Box
        position="fixed"
        inset={0}
        backgroundImage="radial-gradient(circle at 20% 20%, rgba(0,255,142,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(0,100,255,0.03) 0%, transparent 50%)"
        pointerEvents="none"
        zIndex={0}
      />

      {/* Header */}
      <Box
        as="header"
        position="sticky"
        top={0}
        zIndex={100}
        bg="rgba(5,5,10,0.85)"
        backdropFilter="blur(20px)"
        borderBottom="1px solid"
        borderColor="whiteAlpha.80"
        px={{ base: 4, md: 8 }}
        py={4}
      >
        <Flex maxW="1400px" mx="auto" align="center" justify="space-between" gap={4} flexWrap="wrap">
          <VStack align="flex-start" spacing={0}>
            <Flex align="center" gap={2}>
              <Box w="8px" h="8px" bg="brand.400" borderRadius="full" boxShadow="0 0 8px #00ff8e" />
              <Text
                fontFamily="heading"
                fontWeight="800"
                fontSize={{ base: "lg", md: "xl" }}
                letterSpacing="-0.02em"
                color="white"
              >
                AVIVO AI
              </Text>
            </Flex>
            <Text
              fontFamily="mono"
              fontSize="2xs"
              color="whiteAlpha.400"
              letterSpacing="0.2em"
              textTransform="uppercase"
            >
              User Dashboard
            </Text>
          </VStack>

          <HStack spacing={3} flexWrap="wrap">
            <Tooltip label="Add a static user record" placement="bottom" hasArrow>
              <Button
                variant="brand"
                size="sm"
                leftIcon={<PlusIcon />}
                onClick={handleAddUser}
              >
                Add User
              </Button>
            </Tooltip>
            <Tooltip label="Re-fetch from API" placement="bottom" hasArrow>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<RefreshIcon spinning={loading} />}
                onClick={refresh}
                isLoading={loading}
                loadingText="Fetching…"
                fontFamily="mono"
                fontSize="xs"
                border="1px solid"
                borderColor="whiteAlpha.150"
                color="whiteAlpha.700"
                _hover={{ borderColor: "brand.700", color: "brand.400" }}
              >
                Refresh
              </Button>
            </Tooltip>
          </HStack>
        </Flex>
      </Box>

      {/* Main content */}
      <Box as="main" maxW="1400px" mx="auto" px={{ base: 4, md: 8 }} py={8} position="relative" zIndex={1}>

        {/* Toolbar */}
        <Flex align="center" justify="space-between" gap={4} mb={6} flexWrap="wrap">
          <SearchBar query={query} onChange={setQuery} />
          <StatsBar total={users.length} filtered={filtered.length} />
        </Flex>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <Box mb={5}>
              <ErrorBanner message={error} onClose={() => {}} />
            </Box>
          )}
        </AnimatePresence>

        {/* Loading */}
        {loading && users.length === 0 && (
          <Flex justify="center" align="center" py={24} direction="column" gap={4}>
            <Spinner size="xl" color="brand.400" thickness="3px" speed="0.7s" />
            <Text fontFamily="mono" fontSize="sm" color="whiteAlpha.400">
              Fetching users…
            </Text>
          </Flex>
        )}

        {/* User grid */}
        {!loading || users.length > 0 ? (
          filtered.length > 0 ? (
            <SimpleGrid
              columns={{ base: 1, sm: 2, lg: 3, xl: 4 }}
              spacing={4}
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((user, index) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    onDelete={handleDelete}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </SimpleGrid>
          ) : (
            !loading && <EmptyState query={query} />
          )
        ) : null}
      </Box>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </Box>
  );
}

export default App;
