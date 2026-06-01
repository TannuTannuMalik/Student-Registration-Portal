// =============================================
// services/apiService.ts — HTTP calls to backend
// =============================================

import { RegisterPayload, LoginPayload, AuthResponse } from "../types";

// Base URL for the backend Express server
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/**
 * Registers a new student by sending their details to the backend.
 * Returns a success message on completion.
 */
export const registerStudent = async (
  payload: RegisterPayload
): Promise<{ message: string }> => {
  const res = await fetch(`${BASE_URL}/students/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  // Throw descriptive error if the request failed
  if (!res.ok) {
    throw new Error(data.message || "Registration failed. Please try again.");
  }

  return data;
};

/**
 * Authenticates a student using email + password.
 * Returns a JWT token and student name on success.
 */
export const loginStudent = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  const res = await fetch(`${BASE_URL}/students/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed. Check your credentials.");
  }

  return data;
};
