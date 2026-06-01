// =============================================
// types/index.ts — Shared TypeScript interfaces
// =============================================

// Payload for student registration
export interface RegisterPayload {
  fullName: string;
  email: string;
  contactNumber: string;
  gender: "Male" | "Female" | "Other";
  password: string;
  confirmPassword: string;
}

// Payload for student login
export interface LoginPayload {
  email: string;
  password: string;
}

// Structure returned by the backend on login success
export interface AuthResponse {
  token: string;
  message: string;
  studentName: string;
}

// Generic API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
