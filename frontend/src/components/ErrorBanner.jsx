import React from "react";
import { Alert, AlertIcon, AlertTitle, AlertDescription, CloseButton } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionAlert = motion(Alert);

const ErrorBanner = ({ message, onClose }) => (
  <MotionAlert
    status="error"
    variant="subtle"
    bg="rgba(254,178,178,0.08)"
    border="1px solid"
    borderColor="red.800"
    borderRadius="xl"
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
  >
    <AlertIcon color="red.400" />
    <AlertTitle fontFamily="heading" fontWeight="700" fontSize="sm" color="red.300">
      Error
    </AlertTitle>
    <AlertDescription fontSize="sm" color="red.400" fontFamily="mono">
      {message}
    </AlertDescription>
    <CloseButton position="absolute" right={2} top={2} onClick={onClose} color="red.400" />
  </MotionAlert>
);

export default ErrorBanner;
