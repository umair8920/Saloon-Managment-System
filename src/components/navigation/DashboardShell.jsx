import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../providers/ThemeProvider';
import DashboardNavbar from './DashboardNavbar';
import DashboardSidebar from './DashboardSidebar';

export default function DashboardShell({ title, children }) {
  const { theme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <DashboardNavbar title={title} onMenuPress={() => setSidebarOpen(true)} />
      <View style={styles.body}>
        <DashboardSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <View style={styles.content}>{children}</View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  body: {
    flex: 1,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
});
