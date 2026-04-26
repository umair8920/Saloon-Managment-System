import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function ForgotPasswordScreen() {
  const { theme } = useTheme();
  const { resetPassword } = useAuth();
  
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.primary, fontFamily: typography.fontFamily.primary }]}>
            {sent ? "Check Your Email" : "Forgot Password?"}
          </Text>
          <Text style={[styles.subtitle, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
            {sent 
              ? "We've sent a password reset link to your email. Please check your inbox and follow the instructions." 
              : "Enter your email address and we'll send you instructions to reset your password."
            }
          </Text>
        </View>

        {!sent ? (
          <View style={styles.form}>
            <Input
              label="Email Address"
              placeholder="example@gmail.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Button 
              title={loading ? "Sending..." : "Send Reset Link"} 
              onPress={handleReset}
              variant="primary"
              disabled={loading}
              style={styles.btn}
            />

            <TouchableOpacity 
              onPress={() => router.back()} 
              style={styles.backBtn}
            >
              <Text style={[styles.backText, { color: theme.text, fontFamily: typography.fontFamily.secondary }]}>
                Back to Login
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.form}>
            <Button 
              title="Return to Login" 
              onPress={() => router.replace('/(auth)/login')}
              variant="primary"
              style={styles.btn}
            />
            
            <TouchableOpacity 
              onPress={() => setSent(false)} 
              style={styles.backBtn}
            >
              <Text style={[styles.backText, { color: theme.primary, fontFamily: typography.fontFamily.secondary }]}>
                Didn't receive email? Resend
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 100,
    flexGrow: 1,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  form: {
    width: '100%',
  },
  btn: {
    marginTop: 16,
  },
  backBtn: {
    marginTop: 24,
    alignItems: 'center',
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
