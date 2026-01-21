import type {
  RefObject,
  ReactNode,
  ChangeEvent,
  FormEvent,
  InputHTMLAttributes,
  ButtonHTMLAttributes,
} from "react";

export interface FormErrors {
  email: string;
  password: string;
  form: string;
}

export interface FormTouched {
  email: boolean;
  password: boolean;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  touched?: boolean;
  icon: ReactNode;
  onTogglePassword?: () => void;
  showPassword?: boolean;
  inputRef?: RefObject<HTMLInputElement | null>;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  children: ReactNode;
}

export interface SocialButtonProps {
  provider: "google" | "facebook" | "apple";
  onClick?: () => void;
}

export type Theme = "dark" | "light";

export interface UseFormValidationReturn {
  email: string;
  password: string;
  errors: FormErrors;
  touched: FormTouched;
  isLoading: boolean;
  showPassword: boolean;
  isFormValid: boolean;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  setShowPassword: (value: boolean) => void;
  handleEmailChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handlePasswordChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleEmailBlur: () => void;
  handlePasswordBlur: () => void;
  handleSubmit: (e: FormEvent) => Promise<void>;
}

