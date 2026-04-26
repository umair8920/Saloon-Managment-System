import { useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { 
  useFonts, 
  Poppins_400Regular, 
  Poppins_600SemiBold, 
  Poppins_700Bold 
} from '@expo-google-fonts/poppins';
import { 
  Outfit_400Regular, 
  Outfit_600SemiBold 
} from '@expo-google-fonts/outfit';

import { ThemeProvider, useTheme } from './src/providers/ThemeProvider';
import { typography } from './src/theme/typography';
import Button from './src/components/ui/Button';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

function MainScreen() {
  const { theme, isDarkMode, toggleTheme } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.primary, fontFamily: 'Poppins_700Bold' }]}>
            Salon Luxe
          </Text>
          <Text style={[styles.subtitle, { color: theme.textMuted, fontFamily: 'Outfit_400Regular' }]}>
            Premium Management System
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text, fontFamily: 'Poppins_600SemiBold' }]}>
            Theme & Typography
          </Text>
          <Text style={[styles.cardDesc, { color: theme.textMuted, fontFamily: 'Outfit_400Regular' }]}>
            Currently using {isDarkMode ? 'Dark' : 'Light'} Mode. 
            Fonts: Poppins for headings & Outfit for body.
          </Text>
          
          <Button 
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"} 
            onPress={toggleTheme}
            icon={isDarkMode ? "weather-sunny" : "weather-night"} 
            variant="primary"
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text, fontFamily: 'Poppins_600SemiBold' }]}>
            Modern Components
          </Text>
          
          <Button 
            title="Book Appointment" 
            onPress={() => {}} 
            variant="primary"
            icon="calendar-check"
          />
          
          <Button 
            title="View Services" 
            onPress={() => {}} 
            variant="secondary"
            icon="content-cut"
          />

          <Button 
            title="Special Offers" 
            onPress={() => {}} 
            variant="accent"
            icon="star-face"
          />

          <Button 
            title="Manage Staff" 
            onPress={() => {}} 
            variant="outline"
            icon="account-group"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Outfit_400Regular,
    Outfit_600SemiBold,
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider>
      <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
        <MainScreen />
      </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 24,
    paddingTop: 40,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    letterSpacing: 1,
  },
  card: {
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 20,
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 16,
    marginLeft: 4,
  },
});
