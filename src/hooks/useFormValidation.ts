// =============================================
// hooks/useFormValidation.ts — Reusable form validation logic
// =============================================

import { useState } from "react";

// Generic type for form error tracking
type FormErrors<T> = Partial<Record<keyof T, string>>;

/**
 * Custom hook that manages form field values and validation errors.
 * Keeps validation logic out of UI components.
 */
export function useFormValidation<T extends Record<string, string>>(
  initialValues: T
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});

  // Update a single field value and clear its error
  const handleChange = (field: keyof T, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // Set errors manually (used after backend validation)
  const setFieldErrors = (newErrors: FormErrors<T>) => {
    setErrors(newErrors);
  };

  // Clear all errors
  const clearErrors = () => setErrors({});

  return { values, errors, handleChange, setFieldErrors, clearErrors };
}
