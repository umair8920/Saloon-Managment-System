import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';
import Avatar from '../ui/Avatar';

export default function DashboardNavbar({ title, onMenuPress }) {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const { userData, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <View style={[styles.wrap, { backgroundColor: theme.background, borderBottomColor: theme.border }]}>
      <View style={styles.left}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onMenuPress}
          style={[styles.iconButton, { backgroundColor: theme.surface, borderColor: theme.border }]}
        >
          <MaterialCommunityIcons name="menu" size={24} color={theme.text} />
        </TouchableOpacity>

        <View style={styles.titleBlock}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[styles.eyebrow, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}
          >
            Salon Luxe
          </Text>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[styles.title, { color: theme.text, fontFamily: typography.fontFamily.primary }]}
          >
            {title}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={toggleTheme}
          style={[styles.iconButton, { backgroundColor: theme.surface, borderColor: theme.border }]}
        >
          <MaterialCommunityIcons
            name={isDarkMode ? 'weather-sunny' : 'weather-night'}
            size={22}
            color={theme.primary}
          />
        </TouchableOpacity>

        <Pressable onPress={() => setMenuOpen((value) => !value)} style={styles.avatarButton}>
          <Avatar userData={userData} size={42} />
        </Pressable>
      </View>

      {menuOpen && (
        <View style={[styles.menu, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.menuItem}
            onPress={() => {
              setMenuOpen(false);
              router.push('/profile');
            }}
          >
            <MaterialCommunityIcons name="cog-outline" size={20} color={theme.text} />
            <Text style={[styles.menuText, { color: theme.text, fontFamily: typography.fontFamily.secondary }]}>
              Settings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8} style={styles.menuItem} onPress={handleLogout}>
            <MaterialCommunityIcons name="logout" size={20} color={theme.error} />
            <Text style={[styles.menuText, { color: theme.error, fontFamily: typography.fontFamily.secondary }]}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 76,
    paddingHorizontal: 20,
    paddingVertical: 12,
    zIndex: 10,
  },
  eyebrow: {
    fontSize: 12,
    marginBottom: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  left: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 12,
    minWidth: 0,
    paddingRight: 12,
  },
  titleBlock: {
    flex: 1,
    minWidth: 0,
  },
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    flexShrink: 0,
  },
  iconButton: {
    alignItems: 'center',
    borderRadius: 22,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  avatarButton: {
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  menu: {
    borderRadius: 8,
    borderWidth: 1,
    elevation: 8,
    paddingVertical: 6,
    position: 'absolute',
    right: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 18,
    top: 66,
    width: 168,
    zIndex: 20,
  },
  menuItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    minHeight: 44,
    paddingHorizontal: 14,
  },
  menuText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
