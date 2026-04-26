export const roleHomeRoutes = {
  admin: '/(admin)',
  customer: '/(customer)',
  salon_owner: '/(salon)',
};

export const getHomeRouteForRole = (role) => roleHomeRoutes[role] || roleHomeRoutes.customer;
