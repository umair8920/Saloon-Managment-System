import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';
import SectionCard from './SectionCard';

export default function ActivityListCard({ data }) {
  const { theme } = useTheme();

  return (
    <SectionCard title="Recent Activity" subtitle="Latest admin and user events">
      <View style={styles.list}>
        {data.map((item) => (
          <View key={`${item.title}-${item.time}`} style={styles.item}>
            <View style={[styles.iconWrap, { backgroundColor: `${theme.secondary}16` }]}>
              <MaterialCommunityIcons name={item.icon} size={20} color={theme.secondary} />
            </View>
            <View style={styles.textWrap}>
              <Text style={[styles.title, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
                {item.title}
              </Text>
              <Text style={[styles.detail, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
                {item.detail}
              </Text>
            </View>
            <Text
              numberOfLines={1}
              style={[styles.time, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}
            >
              {item.time}
            </Text>
          </View>
        ))}
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 14,
  },
  item: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  iconWrap: {
    alignItems: 'center',
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  detail: {
    fontSize: 12,
    lineHeight: 17,
  },
  time: {
    maxWidth: 64,
    fontSize: 11,
    fontWeight: '600',
  },
});
