import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '../providers/AuthProvider';
import { useTheme } from '../providers/ThemeProvider';
import { getHomeRouteForRole } from '../utils/authRoutes';

export default function Index() {
  const { user, userData, loading } = useAuth();
  const { theme } = useTheme();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!user) {
      if (!inAuthGroup) {
        // Redirect to login if user is not authenticated and not in auth group
        router.replace('/(auth)/login');
      }
    } else if (user && userData) {
      // User is authenticated, redirect based on role
      if (inAuthGroup || segments.length === 0 || segments[0] === '(admin)' || segments[0] === '(customer)' || segments[0] === '(salon)') {
        router.replace(getHomeRouteForRole(userData.role));
      }
    }
  }, [user, userData, loading, segments]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.background }}>
      <ActivityIndicator size="large" color={theme.primary} />
    </View>
  );
}
