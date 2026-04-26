import React from 'react';
import { StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';

const commonItems = [
  { label: 'Profile', icon: 'account-cog-outline', href: '/profile' },
];

const roleItems = {
  admin: [
    { label: 'Dashboard', icon: 'view-dashboard-outline', href: '/(admin)' },
    { label: 'Users', icon: 'account-group-outline', href: '/(admin)/users' },
  ],
  customer: [
    { label: 'Dashboard', icon: 'view-dashboard-outline', href: '/(customer)' },
  ],
  salon_owner: [
    { label: 'Dashboard', icon: 'view-dashboard-outline', href: '/(salon)' },
  ],
};

export default function DashboardSidebar({ open, onClose }) {
  const { theme } = useTheme();
  const { userData } = useAuth();
  const pathname = usePathname();
  const { width } = useWindowDimensions();
  const items = [...(roleItems[userData?.role] || []), ...commonItems];
  const sidebarWidth = Math.min(280, Math.max(236, width * 0.72));

  if (!open) return null;

  const goTo = (href) => {
    onClose();
    router.push(href);
  };

  return (
    <View
      style={[
        styles.sidebar,
        {
          backgroundColor: theme.surface,
          borderRightColor: theme.border,
          width: sidebarWidth,
        },
      ]}
    >
      <View style={styles.header}>
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={[styles.brand, { color: theme.primary, fontFamily: typography.fontFamily.primary }]}
        >
          Salon Luxe
        </Text>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onClose}
          style={[styles.closeButton, { borderColor: theme.border }]}
        >
          <MaterialCommunityIcons name="close" size={22} color={theme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.nav}>
        {items.map((item) => {
          const active = pathname === item.href.replace(/[()]/g, '') || pathname === item.href;

          return (
            <TouchableOpacity
              key={item.href}
              activeOpacity={0.8}
              onPress={() => goTo(item.href)}
              style={[
                styles.navItem,
                {
                  backgroundColor: active ? `${theme.primary}18` : 'transparent',
                  borderColor: active ? theme.primary : 'transparent',
                },
              ]}
            >
              <MaterialCommunityIcons
                name={item.icon}
                size={22}
                color={active ? theme.primary : theme.textMuted}
              />
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={[
                  styles.navText,
                  {
                    color: active ? theme.primary : theme.text,
                    fontFamily: typography.fontFamily.secondary,
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    borderRightWidth: 1,
    padding: 18,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 26,
    minHeight: 44,
  },
  brand: {
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
    marginRight: 10,
  },
  closeButton: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  nav: {
    gap: 8,
  },
  navItem: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    minHeight: 50,
    paddingHorizontal: 14,
  },
  navText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
});
