/**
 * 🎨 GradientButton Component
 *
 * Gradient background'lu modern buton componenti
 * Özellikler:
 * - Gradient background
 * - Haptic feedback
 * - Press animasyonu
 * - Loading state
 * - Glow shadow efekti
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { theme } from '../../lib/theme';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'success' | 'premium' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  hapticEnabled?: boolean;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'lg',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  style,
  textStyle,
  hapticEnabled = true,
}) => {
  const handlePress = () => {
    if (disabled || loading) return;

    // Haptic feedback
    if (hapticEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    onPress();
  };

  // Gradient colors based on variant
  const gradientColors = {
    primary: theme.gradients.primary,
    success: theme.gradients.success,
    premium: theme.gradients.premium,
    danger: theme.gradients.danger,
  };

  // Shadow colors based on variant
  const shadowColor = {
    primary: theme.colors.primary[500],
    success: theme.colors.success.base,
    premium: theme.colors.premium.base,
    danger: theme.colors.danger.base,
  };

  // Size variants
  const sizeStyles = {
    sm: styles.sizeSm,
    md: styles.sizeMd,
    lg: styles.sizeLg,
    xl: styles.sizeXl,
  };

  const textSizeStyles = {
    sm: styles.textSm,
    md: styles.textMd,
    lg: styles.textLg,
    xl: styles.textXl,
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        styles.container,
        sizeStyles[size],
        { shadowColor: shadowColor[variant] },
        disabled && styles.disabled,
        style,
      ]}
    >
      <LinearGradient
        colors={gradientColors[variant]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, sizeStyles[size]]}
      >
        <View style={styles.content}>
          {loading ? (
            <ActivityIndicator color={theme.colors.text.primary} />
          ) : (
            <>
              {icon && iconPosition === 'left' && (
                <View style={styles.iconLeft}>{icon}</View>
              )}
              <Text style={[styles.text, textSizeStyles[size], textStyle]}>
                {title}
              </Text>
              {icon && iconPosition === 'right' && (
                <View style={styles.iconRight}>{icon}</View>
              )}
            </>
          )}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.borderRadius.lg,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  gradient: {
    borderRadius: theme.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: theme.colors.text.primary,
    fontWeight: theme.typography.fontWeight.bold,
  },

  // Size variants
  sizeSm: {
    height: theme.sizes.button.sm.height,
    paddingHorizontal: theme.sizes.button.sm.paddingHorizontal,
  },
  sizeMd: {
    height: theme.sizes.button.md.height,
    paddingHorizontal: theme.sizes.button.md.paddingHorizontal,
  },
  sizeLg: {
    height: theme.sizes.button.lg.height,
    paddingHorizontal: theme.sizes.button.lg.paddingHorizontal,
  },
  sizeXl: {
    height: theme.sizes.button.xl.height,
    paddingHorizontal: theme.sizes.button.xl.paddingHorizontal,
  },

  // Text size variants
  textSm: {
    fontSize: theme.typography.fontSize.sm,
  },
  textMd: {
    fontSize: theme.typography.fontSize.base,
  },
  textLg: {
    fontSize: theme.typography.fontSize.lg,
  },
  textXl: {
    fontSize: theme.typography.fontSize.xl,
  },

  // Icon spacing
  iconLeft: {
    marginRight: theme.spacing[2],
  },
  iconRight: {
    marginLeft: theme.spacing[2],
  },

  // Disabled state
  disabled: {
    opacity: 0.5,
  },
});

export default GradientButton;
