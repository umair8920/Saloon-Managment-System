import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';

const getToneColor = (theme, tone) => {
  if (tone === 'secondary') return theme.secondary;
  if (tone === 'success') return theme.success;
  if (tone === 'warning') return '#F59E0B';
  return theme.primary;
};

export default function MetricCard({ item }) {
  const { theme } = useTheme();
  const toneColor = getToneColor(theme, item.tone);

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={[styles.iconWrap, { backgroundColor: `${toneColor}18` }]}>
        <MaterialCommunityIcons name={item.icon} size={24} color={toneColor} />
      </View>
      <Text style={[styles.label, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
        {item.label}
      </Text>
      <View style={styles.valueRow}>
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.75}
          style={[styles.value, { color: theme.text, fontFamily: typography.fontFamily.primary }]}
        >
          {item.value}
        </Text>
        <Text
          numberOfLines={1}
          style={[styles.change, { color: item.change.startsWith('-') ? theme.error : theme.success }]}
        >
          {item.change}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderWidth: 1,
    flexBasis: '48%',
    flexGrow: 1,
    padding: 16,
  },
  iconWrap: {
    alignItems: 'center',
    borderRadius: 8,
    height: 44,
    justifyContent: 'center',
    marginBottom: 14,
    width: 44,
  },
  label: {
    fontSize: 13,
    marginBottom: 6,
  },
  valueRow: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 8,
    minWidth: 0,
  },
  value: {
    flexShrink: 1,
    fontSize: 24,
    fontWeight: '700',
  },
  change: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
  },
});
