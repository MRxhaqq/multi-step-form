import {
  Box,
  Button,
  Field,
  Heading,
  Input,
  Text,
  VStack,
  HStack,
} from "@chakra-ui/react";

function Step2AccountSetup({ formData, updateForm, nextStep, prevStep }) {
  const handleNext = () => {
    if (!formData.username || !formData.password) {
      alert("Please fill in all fields before continuing.");
      return;
    }
    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters.");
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
          Account setup
        </Heading>
        <Text color="gray.500" fontSize="sm">
          Choose your username and password
        </Text>
      </VStack>

      <VStack gap={5}>
        <Field.Root required width="full">
          <Field.Label fontSize="sm" fontWeight="600" color="gray.700">
            Username
          </Field.Label>
          <Input
            placeholder="e.g. john_dev"
            value={formData.username}
            onChange={(e) => updateForm({ username: e.target.value })}
            size="lg"
            borderRadius="lg"
            borderColor="gray.200"
            _focus={{
              borderColor: "blue.400",
              boxShadow: "0 0 0 3px rgba(66,153,225,0.15)",
            }}
          />
        </Field.Root>

        <Field.Root required width="full">
          <Field.Label fontSize="sm" fontWeight="600" color="gray.700">
            Password
          </Field.Label>
          <Input
            type="password"
            placeholder="Minimum 6 characters"
            value={formData.password}
            onChange={(e) => updateForm({ password: e.target.value })}
            size="lg"
            borderRadius="lg"
            borderColor="gray.200"
            _focus={{
              borderColor: "blue.400",
              boxShadow: "0 0 0 3px rgba(66,153,225,0.15)",
            }}
          />
        </Field.Root>

        <HStack width="full" gap={3} pt={2}>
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

export default Step2AccountSetup;
