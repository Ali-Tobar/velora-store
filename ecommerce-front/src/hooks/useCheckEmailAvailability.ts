import axios from "axios";
import { useEffect, useRef, useState } from "react";

// These states let the form show what is happening with the check.
type TStatus = "idle" | "checking" | "available" | "notAvailable" | "failed";

const useCheckEmailAvailability = () => {
  const [emailAvailabilityStatus, setEmailAvailabilityStatus] =
    useState<TStatus>("idle");
  // Keep the address we last checked to avoid repeating the same request.
  const [enteredEmail, setEnteredEmail] = useState<string | null>(null);
  // Cancel the older request when a newer check starts.
  const requestRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Stop the pending check if the form closes before it finishes.
    return () => {
      requestRef.current?.abort();
    };
  }, []);

  // Ask the backend if this email is already in use.
  const checkEmailAvailability = async (email: string) => {
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;

    setEnteredEmail(email);
    setEmailAvailabilityStatus("checking");

    try {
      const response = await axios.get<{ available: boolean }>(
        "/check-email",
        {
          params: { email },
          signal: controller.signal,
        },
      );

      // Ignore the answer if a newer email check has already started.
      if (requestRef.current !== controller) return;

      setEmailAvailabilityStatus(
        response.data.available ? "available" : "notAvailable",
      );
    } catch (error) {
      // Cancelling is expected when the email changes or the form closes.
      if (axios.isCancel(error) || requestRef.current !== controller) return;

      setEmailAvailabilityStatus("failed");
    }
  };

  // Clear the old result when the email needs a fresh check.
  const resetCheckEmailAvailability = () => {
    requestRef.current?.abort();
    requestRef.current = null;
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
