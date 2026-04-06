import React from "react";
import {
  InputGroup,
  InputLeftElement,
  Input,
  InputRightElement,
  IconButton,
  Text,
} from "@chakra-ui/react";

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const ClearIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const SearchBar = ({ query, onChange }) => {
  return (
    <InputGroup maxW="400px">
      <InputLeftElement pointerEvents="none" color="whiteAlpha.400" h="100%">
        <SearchIcon />
      </InputLeftElement>
      <Input
        placeholder="Search by name, company, role, country…"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        pl={10}
        fontSize="sm"
        fontFamily="mono"
        _placeholder={{ color: "whiteAlpha.300", fontSize: "xs" }}
      />
      {query && (
        <InputRightElement h="100%">
          <IconButton
            aria-label="Clear search"
            icon={<ClearIcon />}
            size="xs"
            variant="ghost"
            color="whiteAlpha.500"
            onClick={() => onChange("")}
            _hover={{ color: "white" }}
          />
        </InputRightElement>
      )}
    </InputGroup>
  );
};

export default SearchBar;
