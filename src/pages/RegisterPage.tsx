// =============================================
// pages/RegisterPage.tsx — Student Registration UI
// =============================================

import { useState } from "react";
import { useFormValidation } from "../hooks/useFormValidation";
import { registerStudent } from "../services/apiService";
import {
  isValidEmail,
  isValidPhone,
  isStrongPassword,
  isValidName,
} from "../utils/validators";

interface Props {
  onRegistered: () => void;
  onGoToLogin: () => void;
}

// Shape of the registration form values
interface RegFormValues {
  fullName: string;
  email: string;
  contactNumber: string;
  gender: string;
  password: string;
  confirmPassword: string;
}

const RegisterPage = ({ onRegistered, onGoToLogin }: Props) => {
  const { values, errors, handleChange, setFieldErrors } =
    useFormValidation<RegFormValues>({
      fullName: "",
      email: "",
      contactNumber: "",
      gender: "Female",
      password: "",
      confirmPassword: "",
    });

  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [serverError, setServerError] = useState("");

  /**
   * Runs client-side validation before hitting the backend.
   * Returns an errors object — empty means all fields passed.
   */
  const validateForm = (): Partial<Record<keyof RegFormValues, string>> => {
    const errs: Partial<Record<keyof RegFormValues, string>> = {};

    if (!isValidName(values.fullName))
      errs.fullName = "Full name must be at least 2 characters.";

    if (!isValidEmail(values.email))
      errs.email = "Please enter a valid email address.";

    if (!isValidPhone(values.contactNumber))
      errs.contactNumber = "Enter a valid phone number (8–15 digits).";

    if (!values.gender)
      errs.gender = "Please select your gender.";

    if (!isStrongPassword(values.password))
      errs.password =
        "Password needs 8+ chars, one uppercase letter, and one number.";

    if (values.confirmPassword !== values.password)
      errs.confirmPassword = "Passwords do not match.";

    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    setSuccessMsg("");

    // Client-side validation first
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      // Send registration data to backend
      const res = await registerStudent({
        fullName: values.fullName,
        email: values.email,
        contactNumber: values.contactNumber,
        gender: values.gender as "Male" | "Female" | "Other",
        password: values.password,
        confirmPassword: values.confirmPassword,
      });

      setSuccessMsg(res.message || "Account created! Redirecting...");

      // Brief delay before navigating to login
      setTimeout(() => onRegistered(), 1500);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setServerError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-card">
      {/* Brand Header */}
      <div className="brand-header">
        <div className="brand-icon">🎓</div>
        <h1>Create Account</h1>
        <p>Student Registration Portal</p>
      </div>

      {/* Server-level messages */}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {serverError && <div className="alert alert-error">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            placeholder="e.g. Tannu Malik"
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            className={errors.fullName ? "error-field" : ""}
          />
          {errors.fullName && (
            <span className="error-msg">{errors.fullName}</span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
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

        {/* Contact Number */}
        <div className="form-group">
          <label htmlFor="contactNumber">Contact Number</label>
          <input
            id="contactNumber"
            type="tel"
            placeholder="+64 21 000 0000"
            value={values.contactNumber}
            onChange={(e) => handleChange("contactNumber", e.target.value)}
            className={errors.contactNumber ? "error-field" : ""}
          />
          {errors.contactNumber && (
            <span className="error-msg">{errors.contactNumber}</span>
          )}
        </div>

        {/* Gender — radio buttons */}
        <div className="form-group">
          <label>Gender</label>
          <div className="radio-group">
            {(["Female", "Male", "Other"] as const).map((option) => (
              <label key={option}>
                <input
                  type="radio"
                  name="gender"
                  value={option}
                  checked={values.gender === option}
                  onChange={() => handleChange("gender", option)}
                />
                {option}
              </label>
            ))}
          </div>
          {errors.gender && (
            <span className="error-msg">{errors.gender}</span>
          )}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Min 8 chars, 1 uppercase, 1 number"
            value={values.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className={errors.password ? "error-field" : ""}
          />
          {errors.password && (
            <span className="error-msg">{errors.password}</span>
          )}
        </div>

        {/* Confirm Password */}
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Re-enter your password"
            value={values.confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
            className={errors.confirmPassword ? "error-field" : ""}
          />
          {errors.confirmPassword && (
            <span className="error-msg">{errors.confirmPassword}</span>
          )}
        </div>

        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? "Creating Account..." : "Register"}
        </button>
      </form>

      <div className="switch-link">
        Already registered?{" "}
        <button onClick={onGoToLogin}>Sign in here</button>
      </div>
    </div>
  );
};

export default RegisterPage;
