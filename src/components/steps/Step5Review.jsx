import {
  Box,
  Button,
  Separator,
  Heading,
  HStack,
  Text,
  VStack,
  Badge,
  Image,
  Circle,
} from "@chakra-ui/react";

function ReviewRow({ label, value }) {
  return (
    <HStack justify="space-between" width="full" py={2}>
      <Text color="gray.500" fontSize="sm" flexShrink={0}>
        {label}
      </Text>
      <Text fontWeight="500" fontSize="sm" textAlign="right" maxW="60%">
        {value || "—"}
      </Text>
    </HStack>
  );
}

function Step5Review({ formData, prevStep, handleSubmit }) {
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
          Review your details
        </Heading>
        <Text color="gray.500" fontSize="sm">
          Everything look good? Go ahead and submit.
        </Text>
      </VStack>

      <VStack gap={0} align="stretch">
        {/* Personal Info */}
        <Box pb={3}>
          <Text
            fontWeight="700"
            fontSize="xs"
            color="blue.500"
            textTransform="uppercase"
            letterSpacing="wider"
            mb={2}
          >
            Personal info
          </Text>
          <ReviewRow label="Full name" value={formData.fullName} />
          <ReviewRow label="Email" value={formData.email} />
        </Box>

        <Separator />

        {/* Account */}
        <Box py={3}>
          <Text
            fontWeight="700"
            fontSize="xs"
            color="blue.500"
            textTransform="uppercase"
            letterSpacing="wider"
            mb={2}
          >
            Account
          </Text>
          <ReviewRow label="Username" value={formData.username} />
          <ReviewRow label="Password" value="••••••••" />
        </Box>

        <Separator />

        {/* Profile — image shown properly here */}
        <Box py={3}>
          <Text
            fontWeight="700"
            fontSize="xs"
            color="blue.500"
            textTransform="uppercase"
            letterSpacing="wider"
            mb={2}
          >
            Profile
          </Text>

          {/* Profile photo preview */}
          <HStack justify="space-between" width="full" py={2}>
            <Text color="gray.500" fontSize="sm">
              Photo
            </Text>
            {formData.photoUrl ? (
              <Circle
                size="48px"
                overflow="hidden"
                borderWidth="2px"
                borderColor="blue.100"
              >
                <Image
                  src={formData.photoUrl}
                  alt="Profile photo"
                  width="48px"
                  height="48px"
                  objectFit="cover"
                />
              </Circle>
            ) : (
              <Text fontSize="sm" color="gray.400">
                No photo uploaded
              </Text>
            )}
          </HStack>

          <ReviewRow label="Bio" value={formData.bio} />
        </Box>

        <Separator />

        {/* Preferences */}
        <Box pt={3}>
          <Text
            fontWeight="700"
            fontSize="xs"
            color="blue.500"
            textTransform="uppercase"
            letterSpacing="wider"
            mb={2}
          >
            Preferences
          </Text>
          <HStack wrap="wrap" gap={2} mb={3}>
            {formData.interests.map((interest) => (
              <Badge
                key={interest}
                colorPalette="blue"
                variant="subtle"
                borderRadius="full"
                px={3}
                py={1}
              >
                {interest}
              </Badge>
            ))}
          </HStack>
          <ReviewRow
            label="Newsletter"
            value={formData.newsletter ? "Subscribed" : "Not subscribed"}
          />
        </Box>
      </VStack>

      {/* Buttons */}
      <HStack mt={6} gap={3} width="full">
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
          colorPalette="green"
          flex={1}
          size="lg"
          borderRadius="lg"
          onClick={handleSubmit}
          _hover={{ transform: "translateY(-1px)", boxShadow: "md" }}
          transition="all 0.2s"
        >
          Submit
        </Button>
      </HStack>
    </Box>
  );
}

export default Step5Review;
