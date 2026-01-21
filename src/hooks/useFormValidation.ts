import { useState } from "react";
import type {
  FormErrors,
  FormTouched,
  UseFormValidationReturn,
} from "../types";

const validateEmail = (value: string): string => {
  if (!value) return "Email is required";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) return "Please enter a valid email address";
  return "";
};

const validatePassword = (value: string): string => {
  if (!value) return "Password is required";
  if (value.length < 8) return "Password must be at least 8 characters";
  return "";
};

export const useFormValidation = (): UseFormValidationReturn => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({
    email: "",
    password: "",
    form: "",
  });
  const [touched, setTouched] = useState<FormTouched>({
    email: false,
    password: false,
  });

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (touched.email) {
      setErrors((prev) => ({ ...prev, email: validateEmail(value), form: "" }));
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    if (touched.password) {
      setErrors((prev) => ({
        ...prev,
        password: validatePassword(value),
        form: "",
      }));
    }
  };

  const handleEmailBlur = () => {
    setTouched((prev) => ({ ...prev, email: true }));
    setErrors((prev) => ({ ...prev, email: validateEmail(email) }));
  };

  const handlePasswordBlur = () => {
    setTouched((prev) => ({ ...prev, password: true }));
    setErrors((prev) => ({ ...prev, password: validatePassword(password) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    setTouched({ email: true, password: true });
    setErrors({ email: emailError, password: passwordError, form: "" });

    if (emailError || passwordError) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));

    if (email === "test@error.com" || password === "wrongpass") {
      setErrors((prev) => ({
        ...prev,
        form: "Invalid email or password. Please check your credentials and try again.",
      }));
      setIsLoading(false);
    } else {
      setErrors({ email: "", password: "", form: "" });
      alert("Login successful! 🎉");
      setIsLoading(false);
    }
  };

  const isFormValid = !validateEmail(email) && !validatePassword(password);

  return {
    email,
    password,
    errors,
    touched,
    isLoading,
    showPassword,
    isFormValid,
    setEmail,
    setPassword,
    setShowPassword,
    handleEmailChange,
    handlePasswordChange,
    handleEmailBlur,
    handlePasswordBlur,
    handleSubmit,
  };
};

