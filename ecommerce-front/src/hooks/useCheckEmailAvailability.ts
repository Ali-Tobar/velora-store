import axios from "axios";
import { useState } from "react";

// These states let the form show what is happening with the check.
type TStatus = "idle" | "checking" | "available" | "notAvailable" | "failed";

const useCheckEmailAvailability = () => {
  const [emailAvailabilityStatus, setEmailAvailabilityStatus] =
    useState<TStatus>("idle");
  // Keep the address we last checked to avoid repeating the same request.
  const [enteredEmail, setEnteredEmail] = useState<string | null>(null);

  // Ask the backend if this email is already in use.
  const checkEmailAvailability = async (email: string) => {
    setEnteredEmail(email);
    setEmailAvailabilityStatus("checking");
    try {
      const response = await axios.get(
        `/users?email=${encodeURIComponent(email)}`,
      );
      // No matching users means the email is available.
      if (response.data.length === 0) {
        setEmailAvailabilityStatus("available");
      } else {
        setEmailAvailabilityStatus("notAvailable");
      }
    } catch {
      setEmailAvailabilityStatus("failed");
    }
  };

  // Clear the old result when the email needs a fresh check.
  const resetCheckEmailAvailability = () => {
    setEmailAvailabilityStatus("idle");
    setEnteredEmail(null);
  };

  return {
    emailAvailabilityStatus,
    enteredEmail,
    checkEmailAvailability,
    resetCheckEmailAvailability,
  };
};

export default useCheckEmailAvailability;
