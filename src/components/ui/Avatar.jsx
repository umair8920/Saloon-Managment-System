import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';
import { getInitials } from '../../utils/profile';

export default function Avatar({ userData, size = 44 }) {
  const { theme } = useTheme();
  const avatarUrl = userData?.photoURL;

  if (avatarUrl) {
    return (
      <Image
        source={{ uri: avatarUrl }}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
      />
    );
  }

  return (
    <View
      style={[
        styles.fallback,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: `${theme.primary}22`,
          borderColor: theme.primary,
        },
      ]}
    >
      <Text
        style={[
          styles.initials,
          {
            color: theme.primary,
            fontSize: Math.max(14, size * 0.36),
            fontFamily: typography.fontFamily.primary,
          },
        ]}
      >
        {getInitials(userData)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    resizeMode: 'cover',
  },
  fallback: {
    alignItems: 'center',
    borderWidth: 1,
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '700',
  },
});
