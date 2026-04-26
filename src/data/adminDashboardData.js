export const adminMetrics = [
  {
    label: 'Total Users',
    value: '1,248',
    change: '+12.4%',
    icon: 'account-group-outline',
    tone: 'primary',
  },
  {
    label: 'Salon Owners',
    value: '186',
    change: '+8.1%',
    icon: 'storefront-outline',
    tone: 'secondary',
  },
  {
    label: 'Customers',
    value: '1,036',
    change: '+14.7%',
    icon: 'account-heart-outline',
    tone: 'success',
  },
  {
    label: 'Pending Reviews',
    value: '26',
    change: '-3.2%',
    icon: 'clock-alert-outline',
    tone: 'warning',
  },
];

export const userRoleDistribution = [
  { label: 'Customers', value: 82, colorKey: 'primary' },
  { label: 'Salon Owners', value: 15, colorKey: 'secondary' },
  { label: 'Admins', value: 3, colorKey: 'accent' },
];

export const weeklySignups = [
  { label: 'Mon', value: 34 },
  { label: 'Tue', value: 48 },
  { label: 'Wed', value: 41 },
  { label: 'Thu', value: 63 },
  { label: 'Fri', value: 58 },
  { label: 'Sat', value: 74 },
  { label: 'Sun', value: 52 },
];

export const recentAdminActivity = [
  {
    title: 'New salon owner registered',
    detail: 'Glow Studio joined the platform',
    time: '12 min ago',
    icon: 'store-plus-outline',
  },
  {
    title: 'Customer profile updated',
    detail: 'A user added a profile photo',
    time: '36 min ago',
    icon: 'account-edit-outline',
  },
  {
    title: 'Role audit completed',
    detail: 'No suspicious role changes found',
    time: '1 hr ago',
    icon: 'shield-check-outline',
  },
  {
    title: 'Inactive profile removed',
    detail: 'Admin deleted an old test account',
    time: '2 hrs ago',
    icon: 'trash-can-outline',
  },
];

export const platformHealth = [
  { label: 'Auth Success Rate', value: '98.6%', status: 'Stable' },
  { label: 'Profile Completion', value: '74%', status: 'Improving' },
  { label: 'Avg. Session', value: '11m', status: 'Healthy' },
];
