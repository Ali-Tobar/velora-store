import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actAuthLogin, resetUI } from "@store/auth/authSlice";
import { useNavigate, useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, type signInType } from "@validations/signInSchema";
import { useForm, type SubmitHandler } from "react-hook-form";

const useLogin = () => {
  // Read the login state and prepare navigation for the user.
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error, accessToken } = useAppSelector((state) => state.auth);
  const [searchParams, setSearchParams] = useSearchParams();

  // Use Zod to validate the email and password as the user types.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<signInType>({
    mode: "onBlur",
    resolver: zodResolver(signInSchema),
  });

  const submitForm: SubmitHandler<signInType> = (data) => {
    // Send the credentials and wait for the login request to finish.
    dispatch(actAuthLogin(data))
      .unwrap()
      .then(() => {
        // Remove the temporary message before returning to the home page.
        if (searchParams.get("message")) {
          setSearchParams("");
        }
        navigate("/");
      })
      .catch(() => {
        // The rejected action is reflected in the auth error state.
      });
  };

  useEffect(() => {
    // Clear old login feedback when leaving this page.
    return () => {
      dispatch(resetUI());
    };
  }, [dispatch]);

  return {
    loading,
    error,
    accessToken,
    formErrors: errors,
    searchParams,
    register,
    handleSubmit,
    submitForm,
  };
};

export default useLogin