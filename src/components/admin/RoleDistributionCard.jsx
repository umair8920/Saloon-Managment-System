import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';
import SectionCard from './SectionCard';

export default function RoleDistributionCard({ data }) {
  const { theme } = useTheme();

  const getColor = (colorKey) => theme[colorKey] || theme.primary;

  return (
    <SectionCard title="Role Distribution" subtitle="Current user mix by account type">
      <View style={styles.stack}>
        {data.map((item) => (
          <View key={item.label} style={styles.row}>
            <View style={styles.rowHeader}>
              <View style={styles.labelWrap}>
                <View style={[styles.dot, { backgroundColor: getColor(item.colorKey) }]} />
                <Text style={[styles.label, { color: theme.text, fontFamily: typography.fontFamily.secondary }]}>
                  {item.label}
                </Text>
              </View>
              <Text style={[styles.percent, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
                {item.value}%
              </Text>
            </View>
            <View style={[styles.track, { backgroundColor: theme.border }]}>
              <View style={[styles.fill, { width: `${item.value}%`, backgroundColor: getColor(item.colorKey) }]} />
            </View>
          </View>
        ))}
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: 14,
  },
  row: {
    gap: 8,
  },
  rowHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  labelWrap: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  percent: {
    fontSize: 14,
    fontWeight: '700',
  },
  track: {
    borderRadius: 8,
    height: 10,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 8,
    height: '100%',
  },
});
