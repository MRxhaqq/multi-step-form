import {
  Box,
  Button,
  Field,
  Heading,
  Input,
  Text,
  VStack,
} from "@chakra-ui/react";

function Step1PersonalInfo({ formData, updateForm, nextStep }) {
  const handleNext = () => {
    if (!formData.fullName || !formData.email) {
      alert("Please fill in all fields before continuing.");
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
          Personal information
        </Heading>
        <Text color="gray.500" fontSize="sm">
          Let's start with the basics
        </Text>
      </VStack>

      <VStack gap={5}>
        <Field.Root required width="full">
          <Field.Label fontSize="sm" fontWeight="600" color="gray.700">
            Full name
          </Field.Label>
          <Input
            placeholder="e.g. John Adeyemi"
            value={formData.fullName}
            onChange={(e) => updateForm({ fullName: e.target.value })}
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
            Email address
          </Field.Label>
          <Input
            type="email"
            placeholder="e.g. john@email.com"
            value={formData.email}
            onChange={(e) => updateForm({ email: e.target.value })}
            size="lg"
            borderRadius="lg"
            borderColor="gray.200"
            _focus={{
              borderColor: "blue.400",
              boxShadow: "0 0 0 3px rgba(66,153,225,0.15)",
            }}
          />
        </Field.Root>

        <Button
          colorPalette="blue"
          width="full"
          size="lg"
          borderRadius="lg"
          onClick={handleNext}
          mt={2}
          _hover={{ transform: "translateY(-1px)", boxShadow: "md" }}
          transition="all 0.2s"
        >
          Continue
        </Button>
      </VStack>
    </Box>
  );
}

export default Step1PersonalInfo;
