import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { lightTheme } from '../styles/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style,
  textStyle,
}) => {
  const styles = StyleSheet.create({
    button: {
      paddingHorizontal: getPadding(size),
      paddingVertical: getPadding(size) * 0.6,
      borderRadius: lightTheme.borderRadius.md,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      fontSize: getfontSize(size),
      fontWeight: '600',
    },
  });

  const getBackgroundColor = () => {
    if (disabled) return '#ccc';
    switch (variant) {
      case 'primary':
        return lightTheme.colors.primary;
      case 'secondary':
        return lightTheme.colors.secondary;
      case 'outline':
        return 'transparent';
      default:
        return lightTheme.colors.primary;
    }
  };

  const getTextColor = () => {
    if (variant === 'outline') return lightTheme.colors.primary;
    return '#fff';
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor() },
        variant === 'outline' && { borderWidth: 1, borderColor: lightTheme.colors.primary },
        disabled && { opacity: 0.5 },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, { color: getTextColor() }, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

function getPadding(size: 'sm' | 'md' | 'lg') {
  switch (size) {
    case 'sm':
      return 8;
    case 'lg':
      return 16;
    default:
      return 12;
  }
}

function getFont (size: 'sm' | 'md' | 'lg') {
  switch (size) {
    case 'sm':
      return 12;
    case 'lg':
      return 18;
    default:
      return 16;
  }
}
