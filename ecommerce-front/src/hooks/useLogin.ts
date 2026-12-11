import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actAuthLogin, resetUI } from "@store/auth/authSlice";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, type signInType } from "@validations/signInSchema";
import { useForm, type SubmitHandler } from "react-hook-form";

// Set by ProtectedRoute when a guest is sent to the login page.
type TLoginLocationState = {
  from?: { pathname: string; search?: string; hash?: string };
};

const useLogin = () => {
  // Read the login state and prepare navigation for the user.
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { loading, error, accessToken } = useAppSelector((state) => state.auth);
  const [searchParams] = useSearchParams();

  // Send the user back to the page that required signing in, or to home.
  const from = (location.state as TLoginLocationState | null)?.from;
  const redirectTo = from?.pathname
    ? `${from.pathname}${from.search ?? ""}${from.hash ?? ""}`
    : "/";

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
        navigate(redirectTo, { replace: true });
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
    redirectTo,
    formErrors: errors,
    searchParams,
    register,
    handleSubmit,
    submitForm,
  };
};

export default useLogin;
