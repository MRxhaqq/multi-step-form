import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  VStack,
} from "@chakra-ui/react";

function SuccessScreen() {
  // Controls the fade-in + slide-up animation on mount
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay so the animation is noticeable when component mounts
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      minH="100vh"
      bgGradient="to-br"
      gradientFrom="blue.50"
      gradientTo="purple.50"
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={4}
    >
      <Container maxW="md">
        <Box
          bg="white"
          borderRadius="2xl"
          boxShadow="0 4px 24px rgba(0,0,0,0.08)"
          borderWidth="1px"
          borderColor="gray.100"
          p={10}
          textAlign="center"
          // CSS transition for the mount animation
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          <VStack gap={5}>
            {/* Animated checkmark circle */}
            <Box
              width="80px"
              height="80px"
              borderRadius="full"
              bg="green.50"
              borderWidth="3px"
              borderColor="green.300"
              display="flex"
              alignItems="center"
              justifyContent="center"
              fontSize="36px"
              style={{
                transform: visible ? "scale(1)" : "scale(0.5)",
                transition:
                  "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s",
              }}
            >
              ✓
            </Box>

            <VStack gap={2}>
              <Heading size="lg" color="gray.800">
                You're all set!
              </Heading>
              <Text color="gray.500" fontSize="sm" lineHeight="tall">
                Your profile has been created successfully. Welcome aboard!
              </Text>
            </VStack>

            {/* Decorative detail cards */}
            <Box
              width="full"
              bg="blue.50"
              borderRadius="xl"
              p={4}
              borderWidth="1px"
              borderColor="blue.100"
            >
              <Text fontSize="sm" color="blue.600" fontWeight="500">
                What's next?
              </Text>
              <VStack align="start" gap={1} mt={2}>
                {[
                  "Explore your personalised dashboard",
                  "Complete your profile setup",
                  "Connect with other developers",
                ].map((item, i) => (
                  <Text key={i} fontSize="xs" color="blue.500">
                    → {item}
                  </Text>
                ))}
              </VStack>
            </Box>

            <Button
              colorPalette="blue"
              size="lg"
              width="full"
              borderRadius="lg"
              onClick={() => window.location.reload()}
              _hover={{ transform: "translateY(-1px)", boxShadow: "md" }}
              transition="all 0.2s"
            >
              Start over
            </Button>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}

export default SuccessScreen;
