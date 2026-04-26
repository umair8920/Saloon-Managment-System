import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';

const RoleSelector = ({ selectedRole, onSelect }) => {
  const { theme } = useTheme();
  
  const roles = [
    { id: 'customer', label: 'Customer', icon: 'account' },
    { id: 'salon_owner', label: 'Salon Owner', icon: 'store' },
    { id: 'admin', label: 'Admin', icon: 'shield-account' },
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
        I am a...
      </Text>
      <View style={styles.grid}>
        {roles.map((role) => (
          <TouchableOpacity
            key={role.id}
            onPress={() => onSelect(role.id)}
            style={[
              styles.roleItem,
              { 
                borderColor: selectedRole === role.id ? theme.primary : theme.border,
                backgroundColor: selectedRole === role.id ? `${theme.primary}10` : 'transparent',
              }
            ]}
          >
            <Text 
              style={[
                styles.roleText, 
                { 
                  color: selectedRole === role.id ? theme.primary : theme.textMuted,
                  fontFamily: typography.fontFamily.secondary,
                  fontWeight: selectedRole === role.id ? '700' : '400',
                }
              ]}
            >
              {role.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    width: '100%',
  },
  label: {
    fontSize: 16,
    marginBottom: 12,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  roleItem: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  roleText: {
    fontSize: 13,
  },
});

export default RoleSelector;
