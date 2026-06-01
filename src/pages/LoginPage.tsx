// =============================================
// pages/LoginPage.tsx — Student Login UI
// =============================================

import { useState } from "react";
import { useFormValidation } from "../hooks/useFormValidation";
import { loginStudent } from "../services/apiService";
import { isValidEmail } from "../utils/validators";

interface Props {
  onLoggedIn: (username: string) => void;
  onGoToRegister: () => void;
}

interface LoginFormValues {
  email: string;
  password: string;
}

const LoginPage = ({ onLoggedIn, onGoToRegister }: Props) => {
  const { values, errors, handleChange, setFieldErrors } =
    useFormValidation<LoginFormValues>({
      email: "",
      password: "",
    });

  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  /**
   * Validates login fields before submitting to the API.
   */
  const validateForm = (): Partial<Record<keyof LoginFormValues, string>> => {
    const errs: Partial<Record<keyof LoginFormValues, string>> = {};

    if (!isValidEmail(values.email))
      errs.email = "Enter a valid email address.";

    if (values.password.trim().length === 0)
      errs.password = "Password cannot be empty.";

    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    // Validate inputs before API call
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      // Call login API — receives JWT token on success
      const res = await loginStudent({
        email: values.email,
        password: values.password,
      });

      // Persist JWT token in localStorage for authenticated requests
      localStorage.setItem("authToken", res.token);

      // Navigate to dashboard, passing the student's name
      onLoggedIn(res.studentName || values.email);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Login failed.";
      setServerError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-card">
      {/* Brand Header */}
      <div className="brand-header">
        <div className="brand-icon">🔐</div>
        <h1>Welcome Back</h1>
        <p>Sign in to your student account</p>
      </div>

      {/* Server error banner */}
      {serverError && <div className="alert alert-error">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        {/* Email */}
        <div className="form-group">
          <label htmlFor="loginEmail">Email Address</label>
          <input
            id="loginEmail"
            type="email"
            placeholder="tannu@example.com"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={errors.email ? "error-field" : ""}
          />
          {errors.email && (
            <span className="error-msg">{errors.email}</span>
          )}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="loginPassword">Password</label>
          <input
            id="loginPassword"
            type="password"
            placeholder="Enter your password"
            value={values.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className={errors.password ? "error-field" : ""}
          />
          {errors.password && (
            <span className="error-msg">{errors.password}</span>
          )}
        </div>

        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="switch-link">
        New student?{" "}
        <button onClick={onGoToRegister}>Create an account</button>
      </div>
    </div>
  );
};

export default LoginPage;
