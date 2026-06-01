// =============================================
// utils/validators.ts — Input validation helpers
// =============================================

/**
 * Validates a standard email address format.
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validates NZ/international phone number — 8 to 15 digits (optionally prefixed with +).
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^\+?[0-9]{8,15}$/;
  return phoneRegex.test(phone.trim());
};

/**
 * Validates password strength: minimum 8 characters,
 * at least one uppercase letter and one digit.
 */
export const isStrongPassword = (password: string): boolean => {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password)
  );
};

/**
 * Validates that a name field is not empty and has at least 2 characters.
 */
export const isValidName = (name: string): boolean => {
  return name.trim().length >= 2;
};
