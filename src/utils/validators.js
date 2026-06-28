/**
 * Core Evaluation Criteria: Input Client-side Validation Engine
 * Validates form parameters prior to launching network requests.
 * * @param {Object} formData - Active local structural state variables from user inputs
 * @returns {Object} Structured key-value error maps matching broken structural invariants
 */
export const validateUserForm = (formData) => {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formData.firstName || !formData.firstName.trim()) {
    errors.firstName = 'First name parameter is required.';
  }

  if (!formData.lastName || !formData.lastName.trim()) {
    errors.lastName = 'Last name parameter is required.';
  }

  if (!formData.email || !formData.email.trim()) {
    errors.email = 'An administrative email endpoint is required.';
  } else if (!emailRegex.test(formData.email.trim())) {
    errors.email = 'Invalid operational layout for email addresses.';
  }

  if (!formData.department) {
    errors.department = 'A structural department alignment must be specified.';
  }

  return errors;
};