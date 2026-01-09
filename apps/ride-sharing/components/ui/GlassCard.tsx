/**
 * 💎 GlassCard Component
 *
 * Glassmorphism efektiyle kart componenti
 * Ana özellikler:
 * - Semi-transparent background
 * - Blur effect (iOS'da native blur, Android'de fallback)
 * - Subtle border
 * - Soft shadow
 */

import React from 'react';
import {
  View,
  ViewProps,
  StyleSheet,
  Platform,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { theme } from '../../lib/theme';

interface GlassCardProps extends ViewProps {
  children: React.ReactNode;
  intensity?: 'light' | 'medium' | 'dark';
  blurEnabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  intensity = 'medium',
  blurEnabled = true,
  style,
  ...props
}) => {
  // Blur intensity mapping
  const blurIntensity = {
    light: 50,
    medium: 70,
    dark: 90,
  };

  // Background opacity based on intensity
  const bgOpacity = {
    light: theme.colors.glass.bgLight,
    medium: theme.colors.glass.bg,
    dark: theme.colors.glass.bgDark,
  };

  // iOS: Use BlurView for native blur
  // Android: Fallback to semi-transparent background
  if (Platform.OS === 'ios' && blurEnabled) {
    return (
      <BlurView
        intensity={blurIntensity[intensity]}
        tint="dark"
        style={[styles.container, style]}
        {...props}
      >
        <View style={styles.content}>{children}</View>
      </BlurView>
    );
  }

  // Android fallback or blur disabled
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: bgOpacity[intensity] },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.glass.border,
    overflow: 'hidden',
    ...theme.shadows.lg,
  },
  content: {
    flex: 1,
  },
});

export default GlassCard;
