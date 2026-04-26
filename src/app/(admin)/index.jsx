import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import ActivityListCard from '../../components/admin/ActivityListCard';
import MetricCard from '../../components/admin/MetricCard';
import PlatformHealthCard from '../../components/admin/PlatformHealthCard';
import RoleDistributionCard from '../../components/admin/RoleDistributionCard';
import SignupTrendCard from '../../components/admin/SignupTrendCard';
import DashboardShell from '../../components/navigation/DashboardShell';
import Button from '../../components/ui/Button';
import {
  adminMetrics,
  platformHealth,
  recentAdminActivity,
  userRoleDistribution,
  weeklySignups,
} from '../../data/adminDashboardData';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';

export default function AdminDashboard() {
  const { theme } = useTheme();
  const { userData } = useAuth();

  return (
    <DashboardShell title="Admin Dashboard">
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.heroText}>
            <Text style={[styles.kicker, { color: theme.primary, fontFamily: typography.fontFamily.secondary }]}>
              Platform Overview
            </Text>
            <Text style={[styles.title, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
              Welcome back, {userData?.firstName || userData?.fullName || 'Admin'}
            </Text>
            <Text style={[styles.subtitle, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
              Track account growth, role distribution, and recent activity across the salon platform.
            </Text>
          </View>

          <View style={styles.heroActions}>
            <Button
              title="Manage Users"
              onPress={() => router.push('/(admin)/users')}
              variant="primary"
              icon="account-group"
              style={styles.actionButton}
            />
          </View>
        </View>

        <View style={styles.metricsGrid}>
          {adminMetrics.map((item) => (
            <MetricCard key={item.label} item={item} />
          ))}
        </View>

        <View style={styles.sectionStack}>
          <SignupTrendCard data={weeklySignups} />
          <RoleDistributionCard data={userRoleDistribution} />
          <PlatformHealthCard data={platformHealth} />
          <ActivityListCard data={recentAdminActivity} />
        </View>
      </ScrollView>
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 36,
  },
  hero: {
    gap: 18,
    marginBottom: 20,
  },
  heroText: {
    gap: 6,
  },
  kicker: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  heroActions: {
    alignItems: 'stretch',
  },
  actionButton: {
    marginVertical: 0,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 12,
  },
  sectionStack: {
    gap: 12,
  },
});
