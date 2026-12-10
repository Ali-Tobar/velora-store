

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actAuthRegister, resetUI } from "@store/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type signUpType } from "@validations/signUpSchema";
import { useForm, type SubmitHandler } from "react-hook-form";
import useCheckEmailAvailability from "./useCheckEmailAvailability";

const useRegister = () => {
  // Get Redux actions and navigation so this hook can handle registration.
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, accessToken } = useAppSelector(
    (state) => state.auth,
  );

  // Create the form and validate each field when it loses focus.
  const {
    register,
    handleSubmit,
    formState: { errors },
    getFieldState,
    trigger,
  } = useForm<signUpType>({
    mode: "onBlur",
    resolver: zodResolver(signUpSchema),
  });

  // Share email availability results with the registration form.
  const {
    emailAvailabilityStatus,
    enteredEmail,
    checkEmailAvailability,
    resetCheckEmailAvailability,
  } = useCheckEmailAvailability();

  const submitForm: SubmitHandler<signUpType> = (data) => {
    // Do not submit while the email is being checked or already used.
    if (
      emailAvailabilityStatus === "notAvailable" ||
      emailAvailabilityStatus === "checking"
    ) {
      return;
    }

    const { firstName, lastName, email, password } = data;

    // Send the account data to Redux and redirect after success.
    dispatch(actAuthRegister({ firstName, lastName, email, password }))
      .unwrap()
      .then(() => navigate("/login?message=account_created"))
      .catch(() => {
        // The rejected action is reflected in the auth error state.
      });
  };

  const emailOnBlurHandler = async (e: React.FocusEvent<HTMLInputElement>) => {
    // Validate the email first, then check it in the backend.
    await trigger("email");
    const value = e.target.value;

    const { isDirty, invalid } = getFieldState("email");
    if (isDirty && !invalid && enteredEmail !== value) {
      checkEmailAvailability(value);
    }
    // Remove the old availability result if the email is not valid.
    if (isDirty && invalid && enteredEmail) {
      resetCheckEmailAvailability();
    }
  };

  useEffect(() => {
    // Clear old loading and error values when the page is closed.
    return () => {
      dispatch(resetUI());
    };
  }, [dispatch]);

  return {
    loading,
    error,
    accessToken,
    formErrors: errors,
    register,
    handleSubmit,
    submitForm,
    emailAvailabilityStatus,
    emailOnBlurHandler,
  };
};

export default useRegister