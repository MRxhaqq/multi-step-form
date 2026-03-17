import { useRef } from "react";
import {
  Box,
  Button,
  Field,
  Heading,
  Image,
  Input,
  Text,
  Textarea,
  VStack,
  HStack,
  Circle,
} from "@chakra-ui/react";

function Step3ProfileDetails({ formData, updateForm, nextStep, prevStep }) {
  const fileInputRef = useRef(null);

  const handleNext = () => {
    if (!formData.bio) {
      alert("Please write a short bio before continuing.");
      return;
    }
    nextStep();
  };

  // When user picks a file, convert it to a base64 string and store it
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      updateForm({ photoUrl: reader.result });
    };
    reader.readAsDataURL(file);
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
          Profile details
        </Heading>
        <Text color="gray.500" fontSize="sm">
          Tell us a little about yourself
        </Text>
      </VStack>

      <VStack gap={5}>
        {/* Profile photo upload */}
        <Field.Root width="full">
          <Field.Label fontSize="sm" fontWeight="600" color="gray.700">
            Profile photo
            <Text
              as="span"
              color="gray.400"
              fontSize="xs"
              fontWeight="400"
              ml={2}
            >
              (optional)
            </Text>
          </Field.Label>

          <HStack gap={4} mt={1}>
            {/* Preview circle */}
            <Circle
              size="72px"
              bg="blue.50"
              borderWidth="2px"
              borderColor={formData.photoUrl ? "blue.300" : "gray.200"}
              borderStyle="dashed"
              overflow="hidden"
              flexShrink={0}
            >
              {formData.photoUrl ? (
                <Image
                  src={formData.photoUrl}
                  alt="Profile preview"
                  width="72px"
                  height="72px"
                  objectFit="cover"
                />
              ) : (
                <Text fontSize="24px">👤</Text>
              )}
            </Circle>

            <VStack align="start" gap={1} flex={1}>
              {/* Hidden real file input */}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              {/* Styled button that triggers the hidden input */}
              <Button
                variant="outline"
                size="sm"
                borderRadius="lg"
                borderColor="blue.200"
                color="blue.600"
                onClick={() => fileInputRef.current.click()}
                _hover={{ bg: "blue.50" }}
              >
                Choose photo
              </Button>
              <Text fontSize="xs" color="gray.400">
                JPG, PNG or GIF — max 5MB
              </Text>
              {formData.photoUrl && (
                <Text
                  fontSize="xs"
                  color="red.400"
                  cursor="pointer"
                  onClick={() => updateForm({ photoUrl: "" })}
                  _hover={{ textDecoration: "underline" }}
                >
                  Remove photo
                </Text>
              )}
            </VStack>
          </HStack>
        </Field.Root>

        <Field.Root required width="full">
          <Field.Label fontSize="sm" fontWeight="600" color="gray.700">
            Bio
          </Field.Label>
          <Textarea
            placeholder="Write a short bio..."
            value={formData.bio}
            onChange={(e) => updateForm({ bio: e.target.value })}
            rows={4}
            borderRadius="lg"
            borderColor="gray.200"
            resize="none"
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

export default Step3ProfileDetails;
