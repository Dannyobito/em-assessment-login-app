import React from "react";
import { EyeIcon, EyeOffIcon } from "./Icons";
import type { InputProps } from "../types";

export const Input: React.FC<InputProps> = ({
  label,
  error,
  touched,
  icon,
  onTogglePassword,
  showPassword,
  inputRef,
  id,
  type,
  ...props
}) => {
  const hasError = error && touched;
  const errorId = `${id}-error`;

  return (
    <div className="login-form__field">
      <div className="login-form__input-container">
        <div className="login-form__icon" aria-hidden="true">
          {icon}
        </div>
        <input
          ref={inputRef}
          id={id}
          type={type}
          className={`login-form__input ${hasError ? "login-form__input--error" : ""}`}
          aria-invalid={hasError ? "true" : "false"}
          aria-describedby={hasError ? errorId : undefined}
          {...props}
        />
        <label htmlFor={id} className="login-form__label">
          {label}
        </label>
        {onTogglePassword && (
          <button
            type="button"
            className="login-form__toggle-password"
            onClick={onTogglePassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            disabled={props.disabled}
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>
      <span
        id={errorId}
        className="login-form__error-message"
        role="alert"
        aria-live="polite"
      >
        {touched && error}
      </span>
    </div>
  );
};

