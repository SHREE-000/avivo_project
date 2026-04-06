import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: { initialColorMode: "dark", useSystemColorMode: false },
  fonts: {
    heading: "'Syne', sans-serif",
    body: "'DM Sans', sans-serif",
    mono: "'DM Mono', monospace",
  },
  colors: {
    brand: {
      50: "#e8fff6",
      100: "#b8ffe2",
      200: "#7dffc9",
      300: "#3bffad",
      400: "#00ff8e",
      500: "#00e07a",
      600: "#00b85f",
      700: "#008a47",
      800: "#005c30",
      900: "#002e17",
    },
    dark: {
      900: "#05050a",
      800: "#0a0a12",
      700: "#10101c",
      600: "#171724",
      500: "#1e1e2e",
      400: "#252538",
      300: "#2e2e45",
    },
  },
  styles: {
    global: {
      body: {
        bg: "#05050a",
        color: "whiteAlpha.900",
      },
      "*": {
        borderColor: "whiteAlpha.100",
      },
    },
  },
  components: {
    Button: {
      variants: {
        brand: {
          bg: "brand.400",
          color: "dark.900",
          fontFamily: "heading",
          fontWeight: "700",
          letterSpacing: "0.05em",
          _hover: { bg: "brand.300", transform: "translateY(-1px)", boxShadow: "0 0 20px rgba(0,255,142,0.4)" },
          _active: { bg: "brand.500", transform: "translateY(0)" },
          transition: "all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        },
        ghost: {
          color: "whiteAlpha.700",
          _hover: { bg: "whiteAlpha.100", color: "white" },
        },
        danger: {
          bg: "transparent",
          color: "red.400",
          border: "1px solid",
          borderColor: "red.800",
          fontSize: "xs",
          fontFamily: "mono",
          letterSpacing: "0.08em",
          _hover: { bg: "red.900", borderColor: "red.500", color: "red.300" },
          transition: "all 0.15s ease",
        },
      },
    },
    Input: {
      variants: {
        filled: {
          field: {
            bg: "dark.500",
            border: "1px solid",
            borderColor: "whiteAlpha.100",
            color: "white",
            fontFamily: "mono",
            _hover: { bg: "dark.400", borderColor: "brand.700" },
            _focus: { bg: "dark.400", borderColor: "brand.400", boxShadow: "0 0 0 1px #00ff8e44" },
          },
        },
      },
      defaultProps: { variant: "filled" },
    },
  },
});

export default theme;
