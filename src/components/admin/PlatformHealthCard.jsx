import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';
import SectionCard from './SectionCard';

export default function PlatformHealthCard({ data }) {
  const { theme } = useTheme();

  return (
    <SectionCard title="Platform Health" subtitle="Operational snapshot for today">
      <View style={styles.grid}>
        {data.map((item) => (
          <View key={item.label} style={[styles.tile, { borderColor: theme.border }]}>
            <Text style={[styles.value, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
              {item.value}
            </Text>
            <Text style={[styles.label, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
              {item.label}
            </Text>
            <Text style={[styles.status, { color: theme.success, fontFamily: typography.fontFamily.secondary }]}>
              {item.status}
            </Text>
          </View>
        ))}
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: 10,
  },
  tile: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 14,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  label: {
    fontSize: 13,
    marginBottom: 8,
  },
  status: {
    fontSize: 12,
    fontWeight: '700',
  },
});
