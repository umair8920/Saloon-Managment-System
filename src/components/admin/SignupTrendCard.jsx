import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';
import SectionCard from './SectionCard';

export default function SignupTrendCard({ data }) {
  const { theme } = useTheme();
  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <SectionCard title="Weekly Signups" subtitle="New account creation across the platform">
      <View style={styles.chart}>
        {data.map((item) => {
          const height = Math.max(18, (item.value / maxValue) * 128);

          return (
            <View key={item.label} style={styles.barColumn}>
              <Text style={[styles.value, { color: theme.text, fontFamily: typography.fontFamily.secondary }]}>
                {item.value}
              </Text>
              <View style={[styles.barTrack, { backgroundColor: `${theme.primary}12` }]}>
                <View style={[styles.bar, { height, backgroundColor: theme.primary }]} />
              </View>
              <Text style={[styles.label, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
                {item.label}
              </Text>
            </View>
          );
        })}
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  chart: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 10,
    height: 190,
    justifyContent: 'space-between',
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
  },
  value: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 6,
  },
  barTrack: {
    alignItems: 'center',
    borderRadius: 8,
    height: 132,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    width: '100%',
  },
  bar: {
    borderRadius: 8,
    width: '100%',
  },
  label: {
    fontSize: 12,
    marginTop: 8,
  },
});
