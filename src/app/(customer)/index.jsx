import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';
import Button from '../../components/ui/Button';
import DashboardShell from '../../components/navigation/DashboardShell';

export default function CustomerDashboard() {
  const { theme } = useTheme();
  const { userData } = useAuth();

  return (
    <DashboardShell title="Customer Dashboard">
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
          Customer Dashboard
        </Text>
        <Text style={[styles.welcome, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
          Welcome, {userData?.fullName || 'Guest'}!
        </Text>
        
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.cardText, { color: theme.text, fontFamily: typography.fontFamily.secondary }]}>
            Find and book your favorite salon services. Your upcoming appointments will appear here.
          </Text>
        </View>

        <Button
          title="Profile Settings"
          onPress={() => router.push('/profile')}
          variant="outline"
          icon="account-cog"
          style={styles.logoutBtn}
        />
      </View>
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  welcome: {
    fontSize: 16,
    marginBottom: 40,
  },
  card: {
    width: '100%',
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 40,
  },
  cardText: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  logoutBtn: {
    width: '100%',
  },
});
