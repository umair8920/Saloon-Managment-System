export const splitDisplayName = (fullName = '') => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);

  return {
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' '),
  };
};

export const joinName = (firstName = '', lastName = '') =>
  [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');

export const getInitials = (profile) => {
  const safeProfile = profile || {};
  const nameParts = splitDisplayName(safeProfile.fullName);
  const firstName = safeProfile.firstName || nameParts.firstName;
  const lastName = safeProfile.lastName || nameParts.lastName;
  const firstInitial = firstName.trim().charAt(0);
  const lastInitial = lastName.trim().charAt(0);
  const initials = `${firstInitial}${lastInitial}`.toUpperCase();

  return initials || safeProfile.email?.charAt(0)?.toUpperCase() || 'U';
};

export const formatRole = (role = '') =>
  role.replace('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
