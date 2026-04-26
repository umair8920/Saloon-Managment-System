import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../providers/ThemeProvider';
import { typography } from '../../theme/typography';

const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  icon, 
  style, 
  textStyle,
  disabled = false,
}) => {
  const { theme } = useTheme();

  const getBackgroundColor = () => {
    switch (variant) {
      case 'secondary': return theme.secondary;
      case 'accent': return theme.accent;
      case 'outline': return 'transparent';
      default: return theme.primary;
    }
  };

  const getTextColor = () => {
    if (variant === 'outline') return theme.primary;
    if (variant === 'accent') return theme.black; // Mint transition
    return theme.white;
  };

  const getBorderColor = () => {
    if (variant === 'outline') return theme.primary;
    return 'transparent';
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        { 
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          borderWidth: variant === 'outline' ? 2 : 0,
          shadowColor: theme.black,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 5,
          opacity: disabled ? 0.65 : 1,
        },
        style
      ]}
    >
      <View style={styles.content}>
        {icon && (
          <MaterialCommunityIcons 
            name={icon} 
            size={20} 
            color={getTextColor()} 
            style={styles.icon} 
          />
        )}
        <Text 
          style={[
            styles.text, 
            { 
              color: getTextColor(),
              fontFamily: typography.fontFamily.secondary,
              fontWeight: typography.fontWeight.semiBold,
            }, 
            textStyle
          ]}
        >
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: typography.fontSize.md,
    letterSpacing: 0.5,
  },
  icon: {
    marginRight: 8,
  },
});

export default Button;
