/**
 * Structural Data Mapping Transform Helper
 * Maps raw JSONPlaceholder schema into explicit project requirements:
 * Splitting fullName into firstName/lastName & attaching standard operational departments.
 * * @param {Object} rawUser - User object received directly from the remote REST endpoint
 * @returns {Object} Cleaned and normalized local state-friendly schema object
 */
export const mapRawUserToSchema = (rawUser) => {
  if (!rawUser.name) return rawUser;
  
  const nameParts = rawUser.name.trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';

  return {
    id: rawUser.id,
    firstName,
    lastName,
    email: rawUser.email || '',
    department: rawUser.department || 'Engineering', // Dynamic structural allocation fallback
  };
};