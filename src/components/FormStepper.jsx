import { Box, HStack, Text, VStack } from "@chakra-ui/react";

const STEPS = [
  { number: 1, label: "Personal" },
  { number: 2, label: "Account" },
  { number: 3, label: "Profile" },
  { number: 4, label: "Preferences" },
  { number: 5, label: "Review" },
];

function FormStepper({ currentStep }) {
  return (
    <Box width="full" px={2}>
      {/* Step indicators row */}
      <HStack justify="space-between" align="flex-start" position="relative">
        {/* The connecting line behind all steps */}
        <Box
          position="absolute"
          top="18px"
          left="10%"
          right="10%"
          height="2px"
          bg="gray.200"
          zIndex={0}
        />

        {/* Completed progress line — grows as steps complete */}
        <Box
          position="absolute"
          top="18px"
          left="10%"
          height="2px"
          bg="blue.400"
          zIndex={1}
          transition="width 0.4s ease"
          width={`${(currentStep / (STEPS.length - 1)) * 80}%`}
        />

        {STEPS.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;
          const isPending = index > currentStep;

          return (
            <VStack
              key={step.number}
              gap={2}
              align="center"
              zIndex={2}
              flex={1}
            >
              {/* Circle indicator */}
              <Box
                width="36px"
                height="36px"
                borderRadius="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
                fontWeight="700"
                fontSize="sm"
                transition="all 0.3s ease"
                bg={isCompleted ? "blue.400" : isActive ? "white" : "white"}
                borderWidth="2px"
                borderColor={
                  isCompleted ? "blue.400" : isActive ? "blue.400" : "gray.200"
                }
                color={
                  isCompleted ? "white" : isActive ? "blue.500" : "gray.400"
                }
                boxShadow={
                  isActive ? "0 0 0 4px rgba(66,153,225,0.15)" : "none"
                }
              >
                {/* Show checkmark if completed, number otherwise */}
                {isCompleted ? "✓" : step.number}
              </Box>

              {/* Step label below circle */}
              <Text
                fontSize="xs"
                fontWeight={isActive ? "700" : "400"}
                color={
                  isCompleted ? "blue.400" : isActive ? "blue.500" : "gray.400"
                }
                transition="all 0.3s ease"
                textAlign="center"
              >
                {step.label}
              </Text>
            </VStack>
          );
        })}
      </HStack>
    </Box>
  );
}

export default FormStepper;
