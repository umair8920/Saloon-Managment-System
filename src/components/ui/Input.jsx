import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';

const Input = ({ label, error, ...props }) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
          {label}
        </Text>
      )}
      <View 
        style={[
          styles.inputContainer, 
          { 
            backgroundColor: theme.surface, 
            borderColor: error ? theme.error : theme.border,
          }
        ]}
      >
        <TextInput
          placeholderTextColor={theme.textMuted}
          style={[
            styles.input, 
            { 
              color: theme.text, 
              fontFamily: typography.fontFamily.secondary 
            }
          ]}
          {...props}
        />
      </View>
      {error && (
        <Text style={[styles.errorText, { color: theme.error, fontFamily: typography.fontFamily.secondary }]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '600',
  },
  inputContainer: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  input: {
    fontSize: 16,
    width: '100%',
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});

export default Input;
