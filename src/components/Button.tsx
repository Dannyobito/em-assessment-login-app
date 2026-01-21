import React from "react";
import type { ButtonProps } from "../types";

export const Button: React.FC<ButtonProps> = ({
  isLoading = false,
  children,
  disabled,
  type = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      className="login-form__btn"
      disabled={isLoading || disabled}
      aria-busy={isLoading}
      {...props}
    >
      <span className="login-form__btn-content">
        {isLoading && (
          <span className="login-form__spinner" aria-hidden="true"></span>
        )}
        {isLoading ? "Logging in..." : children}
      </span>
    </button>
  );
};

