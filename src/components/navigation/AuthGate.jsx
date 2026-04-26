import { Redirect, Stack } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../providers/ThemeProvider';
import { getHomeRouteForRole } from '../../utils/authRoutes';

export function LoadingScreen() {
  const { theme } = useTheme();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.background }}>
      <ActivityIndicator size="large" color={theme.primary} />
    </View>
  );
}

export function AuthOnlyStack() {
  const { user, userData, loading } = useAuth();

  if (loading) return <LoadingScreen />;
  if (user) return <Redirect href={getHomeRouteForRole(userData?.role)} />;

  return <Stack screenOptions={{ headerShown: false }} />;
}

export function ProtectedStack({ role }) {
  const { user, userData, loading } = useAuth();

  if (loading) return <LoadingScreen />;
  if (!user) return <Redirect href="/(auth)/login" />;
  if (role && userData?.role && userData.role !== role) {
    return <Redirect href={getHomeRouteForRole(userData.role)} />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
