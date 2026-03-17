import {
  Box,
  Button,
  Heading,
  HStack,
  Text,
  VStack,
  Switch,
} from "@chakra-ui/react";

const INTEREST_OPTIONS = [
  "Web Development",
  "UI/UX Design",
  "Mobile Apps",
  "Data Science",
  "DevOps",
  "Open Source",
];

// A custom styled checkbox card — avoids Chakra v3 Checkbox issues entirely
function InterestCard({ label, isSelected, onToggle }) {
  return (
    <Box
      as="button"
      onClick={onToggle}
      px={4}
      py={2}
      borderRadius="full"
      borderWidth="1.5px"
      borderColor={isSelected ? "blue.400" : "gray.200"}
      bg={isSelected ? "blue.50" : "white"}
      color={isSelected ? "blue.600" : "gray.600"}
      fontWeight={isSelected ? "600" : "400"}
      fontSize="sm"
      cursor="pointer"
      transition="all 0.15s"
      _hover={{
        borderColor: "blue.300",
        bg: isSelected ? "blue.50" : "gray.50",
      }}
    >
      {isSelected ? "✓ " : ""}
      {label}
    </Box>
  );
}

function Step4Preferences({ formData, updateForm, nextStep, prevStep }) {
  const toggleInterest = (interest) => {
    const already = formData.interests.includes(interest);
    if (already) {
      updateForm({
        interests: formData.interests.filter((i) => i !== interest),
      });
    } else {
      updateForm({
        interests: [...formData.interests, interest],
      });
    }
  };

  const handleNext = () => {
    if (formData.interests.length === 0) {
      alert("Please select at least one interest.");
      return;
    }
    nextStep();
  };

  return (
    <Box
      bg="white"
      p={8}
      borderRadius="2xl"
      boxShadow="0 4px 24px rgba(0,0,0,0.08)"
      borderWidth="1px"
      borderColor="gray.100"
    >
      <VStack gap={2} align="start" mb={6}>
        <Heading size="lg" color="gray.800">
          Preferences
        </Heading>
        <Text color="gray.500" fontSize="sm">
          Select your interests and notification settings
        </Text>
      </VStack>

      <VStack gap={6} align="start">
        <Box width="full">
          <Text fontSize="sm" fontWeight="600" color="gray.700" mb={3}>
            Interests
            <Text
              as="span"
              color="gray.400"
              fontWeight="400"
              ml={2}
              fontSize="xs"
            >
              (select at least one)
            </Text>
          </Text>
          <HStack wrap="wrap" gap={2}>
            {INTEREST_OPTIONS.map((interest) => (
              <InterestCard
                key={interest}
                label={interest}
                isSelected={formData.interests.includes(interest)}
                onToggle={() => toggleInterest(interest)}
              />
            ))}
          </HStack>
        </Box>

        {/* Newsletter toggle */}
        <Box
          width="full"
          p={4}
          borderRadius="xl"
          bg="gray.50"
          borderWidth="1px"
          borderColor="gray.100"
        >
          <HStack justify="space-between">
            <VStack align="start" gap={0}>
              <Text fontSize="sm" fontWeight="600" color="gray.700">
                Newsletter
              </Text>
              <Text fontSize="xs" color="gray.500">
                Receive weekly tips and updates
              </Text>
            </VStack>
            <Switch.Root
              checked={formData.newsletter}
              onCheckedChange={(e) => updateForm({ newsletter: e.checked })}
              colorPalette="blue"
            >
              <Switch.HiddenInput />
              <Switch.Control />
            </Switch.Root>
          </HStack>
        </Box>

        <HStack width="full" gap={3}>
          <Button
            variant="outline"
            flex={1}
            size="lg"
            borderRadius="lg"
            borderColor="gray.200"
            color="gray.600"
            onClick={prevStep}
            _hover={{ bg: "gray.50" }}
          >
            Back
          </Button>
          <Button
            colorPalette="blue"
            flex={1}
            size="lg"
            borderRadius="lg"
            onClick={handleNext}
            _hover={{ transform: "translateY(-1px)", boxShadow: "md" }}
            transition="all 0.2s"
          >
            Continue
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
}

export default Step4Preferences;
