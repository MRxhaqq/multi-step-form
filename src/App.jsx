import { useState, useEffect } from "react";
import { Box, Container, Heading, Text } from "@chakra-ui/react";

// Step components (we'll build these in Phase 3)
import Step1PersonalInfo from "./components/steps/Step1PersonalInfo";
import Step2AccountSetup from "./components/steps/Step2AccountSetup";
import Step3ProfileDetails from "./components/steps/Step3ProfileDetails";
import Step4Preferences from "./components/steps/Step4Preferences";
import Step5Review from "./components/steps/Step5Review";

// Other components (we'll build these too)
import FormStepper from "./components/FormStepper";
import SuccessScreen from "./components/SuccessScreen";

// The key that identifies our data in sessionStorage
const STORAGE_KEY = "multiStepFormData";

function App() {
  // --- STATE 1: All form data in one object ---
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    bio: "",
    photoUrl: "",
    interests: [],
    newsletter: false,
  });

  // --- STATE 2: Which step are we on? (0 = Step 1) ---
  const [currentStep, setCurrentStep] = useState(0);

  // --- STATE 3: Has the form been submitted? ---
  const [isSubmitted, setIsSubmitted] = useState(false);

  // --- EFFECT 1: When the app loads, check if saved data exists ---
  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []); // empty [] means this runs once when the app first loads

  // --- EFFECT 2: Every time formData changes, save it ---
  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [formData]); // [formData] means this runs whenever formData changes

  // --- FUNCTION: Update specific fields in formData ---
  const updateForm = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  // --- FUNCTION: Go to next step ---
  const nextStep = () => setCurrentStep((prev) => prev + 1);

  // --- FUNCTION: Go to previous step ---
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  // --- FUNCTION: Handle final submission ---
  const handleSubmit = () => {
    sessionStorage.removeItem(STORAGE_KEY); // clear saved data
    setIsSubmitted(true); // show success screen
  };

  // An array of all step components, in order
  // We use currentStep as the index to pick which one to show
  const steps = [
    <Step1PersonalInfo
      formData={formData}
      updateForm={updateForm}
      nextStep={nextStep}
    />,
    <Step2AccountSetup
      formData={formData}
      updateForm={updateForm}
      nextStep={nextStep}
      prevStep={prevStep}
    />,
    <Step3ProfileDetails
      formData={formData}
      updateForm={updateForm}
      nextStep={nextStep}
      prevStep={prevStep}
    />,
    <Step4Preferences
      formData={formData}
      updateForm={updateForm}
      nextStep={nextStep}
      prevStep={prevStep}
    />,
    <Step5Review
      formData={formData}
      prevStep={prevStep}
      handleSubmit={handleSubmit}
    />,
  ];

  // If submitted, show the success screen instead of the form
  if (isSubmitted) {
    return <SuccessScreen />;
  }

  return (
    <Box
      minH="100vh"
      bgGradient="to-br"
      gradientFrom="blue.50"
      gradientTo="purple.50"
      py={10}
      px={4}
    >
      <Container maxW="lg">
        {/* Page header */}
        <Box textAlign="center" mb={8}>
          <Heading
            size="2xl"
            color="gray.800"
            fontWeight="800"
            letterSpacing="tight"
          >
            Create your account
          </Heading>
          <Text color="gray.500" mt={2} fontSize="sm">
            Step {currentStep + 1} of {steps.length} — takes less than 2 minutes
          </Text>
        </Box>

        {/* Progress bar */}
        <FormStepper currentStep={currentStep} />

        {/* Form step */}
        {/* Form step — with fade+slide animation on step change */}
        <Box
          mt={8}
          key={currentStep}
          style={{
            animation: "stepIn 0.35s ease forwards",
          }}
        >
          <style>{`
    @keyframes stepIn {
      from {
        opacity: 0;
        transform: translateY(16px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `}</style>
          {steps[currentStep]}
        </Box>
      </Container>
    </Box>
  );
}

export default App;
