import React, { useRef, useEffect } from "react";
import { Input } from "./Input";
import { Button } from "./Button";
import { SocialButton } from "./SocialButton";
import { Logo } from "./Logo";
import { Illustration } from "./Illustration";
import { EmailIcon, LockIcon } from "./Icons";
import { useFormValidation } from "../hooks/useFormValidation";
import { useTheme } from "../hooks/useTheme";
import "../styles/LoginForm.css";

export const LoginForm: React.FC = () => {
  const {
    email,
    password,
    errors,
    touched,
    isLoading,
    showPassword,
    isFormValid,
    setShowPassword,
    handleEmailChange,
    handlePasswordChange,
    handleEmailBlur,
    handlePasswordBlur,
    handleSubmit,
  } = useFormValidation();

  const { theme, toggleTheme, getThemeIcon } = useTheme();
  const emailInputRef = useRef<HTMLInputElement>(null);
  const firstErrorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (errors.form && firstErrorRef.current) {
      firstErrorRef.current.focus();
    }
  }, [errors.form]);

  return (
    <div className="login-page">
      <Logo />

      <div className="login-container">
        <div className="login-form-section">
          <h1 className="login-form__title">Welcome back Martian!!</h1>

          <form
            className="login-form"
            onSubmit={handleSubmit}
            aria-label="Login form"
            noValidate
          >
            <Input
              inputRef={emailInputRef}
              id="email-input"
              type="email"
              label="Email"
              placeholder="email@gmail.com"
              value={email}
              onChange={handleEmailChange}
              onBlur={handleEmailBlur}
              error={errors.email}
              touched={touched.email}
              icon={<EmailIcon />}
              autoComplete="username"
              required
              disabled={isLoading}
            />

            <Input
              id="password-input"
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={handlePasswordChange}
              onBlur={handlePasswordBlur}
              error={errors.password}
              touched={touched.password}
              icon={<LockIcon />}
              onTogglePassword={() => setShowPassword(!showPassword)}
              showPassword={showPassword}
              autoComplete="current-password"
              required
              disabled={isLoading}
            />

            <div className="login-form__actions">
              <a href="#forgot" className="login-form__forgot-password">
                Forgot Password?
              </a>
            </div>

            {errors.form && (
              <div
                className="login-form__form-error"
                role="alert"
                ref={firstErrorRef}
                tabIndex={-1}
                aria-live="assertive"
              >
                {errors.form}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading || !isFormValid}
              isLoading={isLoading}
            >
              Login
            </Button>

            <div className="login-form__divider">- or -</div>

            <div className="login-form__social">
              <SocialButton provider="google" />
              <SocialButton provider="facebook" />
              <SocialButton provider="apple" />
            </div>

            <p className="login-form__signup">
              Don't have an account?{" "}
              <a href="#signup" className="login-form__signup-link">
                Sign up
              </a>
            </p>
          </form>
        </div>

        <Illustration />
      </div>

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Theme: ${theme}. Click to cycle through themes.`}
        title={`Current theme: ${theme}`}
      >
        {getThemeIcon()}
      </button>
    </div>
  );
};

