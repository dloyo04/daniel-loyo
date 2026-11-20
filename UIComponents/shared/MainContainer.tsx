import { Box, type BoxProps } from "@chakra-ui/react";

export const MainContainer = ({ children, ...rest }: BoxProps) => {
  return (
    <Box
      as="main"
      mx="auto"
      maxW="540px" 
      minH="100dvh"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      py={{ base: 20, md: 28 }}
      px={{ base: 6, md: 0 }}
      {...rest}
    >
      {children}
    </Box>
  );
};
