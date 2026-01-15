/**
 * 🎨 RideShare App - Design System Theme
 *
 * Tüm renk, tipografi, spacing ve animasyon değerleri
 * Tasarım dokümantasyonu: ../docs/DESIGN_SYSTEM.md
 */

// ============================================
// 🌈 COLORS
// ============================================

export const colors = {
  // Primary - Vibrant Purple/Blue Gradient
  primary: {
    50: '#F5F3FF',
    100: '#EDE9FE',
    200: '#DDD6FE',
    300: '#C4B5FD',
    400: '#A78BFA',
    500: '#8B5CF6', // Primary base
    600: '#7C3AED', // Primary dark
    700: '#6D28D9',
    800: '#5B21B6',
    900: '#4C1D95',
  },

  // Secondary & Accent Colors
  success: {
    light: '#6EE7B7',
    base: '#10B981',
    dark: '#059669',
  },

  premium: {
    light: '#FCD34D',
    base: '#F59E0B',
    dark: '#D97706',
  },

  accent: {
    light: '#F9A8D4',
    base: '#EC4899',
    dark: '#DB2777',
  },

  info: {
    light: '#7DD3FC',
    base: '#0EA5E9',
    dark: '#0284C7',
  },

  danger: {
    light: '#FCA5A5',
    base: '#EF4444',
    dark: '#DC2626',
  },

  // Dark Mode Palette
  background: {
    primary: '#0F172A', // Slate-900
    secondary: '#1E293B', // Slate-800
    tertiary: '#334155', // Slate-700
    elevated: '#475569', // Slate-600
  },

  text: {
    primary: '#F8FAFC', // Slate-50
    secondary: '#CBD5E1', // Slate-300
    tertiary: '#94A3B8', // Slate-400
    inverse: '#1E293B', // Slate-800
  },

  // Glassmorphism
  glass: {
    bg: 'rgba(30, 41, 59, 0.7)', // Slate-800 70%
    bgLight: 'rgba(30, 41, 59, 0.5)', // Slate-800 50%
    bgDark: 'rgba(30, 41, 59, 0.9)', // Slate-800 90%
    border: 'rgba(148, 163, 184, 0.2)', // Slate-400 20%
    borderActive: 'rgba(148, 163, 184, 0.4)', // Slate-400 40%
  },
} as const;

// Gradient definitions (for LinearGradient component)
export const gradients = {
  primary: ['#6B5CE7', '#4F46E5'],
  success: ['#10B981', '#059669'],
  premium: ['#F59E0B', '#D97706'],
  danger: ['#EF4444', '#DC2626'],
  accent: ['#EC4899', '#DB2777'],
} as const;

// ============================================
// 📝 TYPOGRAPHY
// ============================================

export const typography = {
  // Font Families
  fonts: {
    heading: 'System',
    body: 'System',
    mono: 'Courier',
  },

  // Font Sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 64,
  },

  // Font Weights
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    black: '900' as const,
  },

  // Line Heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.6,
  },

  // Letter Spacing
  letterSpacing: {
    tight: -0.02,
    normal: 0,
    wide: 0.02,
  },
} as const;

// Typography presets
export const textStyles = {
  h1: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    lineHeight: typography.lineHeight.tight,
    letterSpacing: typography.letterSpacing.tight,
  },
  h2: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    lineHeight: typography.lineHeight.tight,
  },
  h3: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.semibold,
    lineHeight: typography.lineHeight.normal,
  },
  bodyLarge: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.lineHeight.relaxed,
  },
  body: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.normal,
    lineHeight: typography.lineHeight.relaxed,
  },
  bodySmall: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.normal,
    lineHeight: typography.lineHeight.normal,
  },
  caption: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.lineHeight.normal,
    letterSpacing: typography.letterSpacing.wide,
    textTransform: 'uppercase' as const,
  },
  price: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    letterSpacing: typography.letterSpacing.tight,
  },
} as const;

// ============================================
// 📏 SPACING & LAYOUT
// ============================================

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
} as const;

export const borderRadius = {
  none: 0,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  full: 9999,
} as const;

// ============================================
// 🎨 SHADOWS
// ============================================

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
  },
  // Neon glow effects
  glow: {
    shadowColor: colors.primary[500],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  glowSuccess: {
    shadowColor: colors.success.base,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  glowPremium: {
    shadowColor: colors.premium.base,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

// ============================================
// 🎬 ANIMATIONS
// ============================================

export const animation = {
  // Durations (in milliseconds)
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
    slower: 800,
  },

  // Spring config for Reanimated
  spring: {
    damping: 15,
    mass: 1,
    stiffness: 100,
    overshootClamping: false,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },

  // Easing (for Animated API)
  easing: {
    linear: 'linear',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
} as const;

// ============================================
// 📱 COMPONENT SIZES
// ============================================

export const sizes = {
  // Buttons
  button: {
    sm: { height: 40, paddingHorizontal: spacing[4] },
    md: { height: 48, paddingHorizontal: spacing[5] },
    lg: { height: 56, paddingHorizontal: spacing[6] },
    xl: { height: 64, paddingHorizontal: spacing[8] },
  },

  // Input fields
  input: {
    sm: { height: 40 },
    md: { height: 48 },
    lg: { height: 56 },
  },

  // Icons
  icon: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
  },

  // Avatar
  avatar: {
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
  },
} as const;

// ============================================
// 🎨 COMPONENT STYLES
// ============================================

export const componentStyles = {
  // Glassmorphism Card
  glassCard: {
    backgroundColor: colors.glass.bg,
    borderWidth: 1,
    borderColor: colors.glass.border,
    borderRadius: borderRadius.lg,
    ...shadows.lg,
  },

  // Input Field
  input: {
    height: sizes.input.lg.height,
    backgroundColor: colors.glass.bgLight,
    borderWidth: 1,
    borderColor: colors.glass.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing[4],
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
  },

  // Card
  card: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing[4],
    ...shadows.md,
  },

  // Pill/Tag
  pill: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderRadius: borderRadius.full,
    backgroundColor: colors.glass.bgLight,
    borderWidth: 1,
    borderColor: colors.glass.border,
  },
} as const;

// ============================================
// 📐 LAYOUT CONSTANTS
// ============================================

export const layout = {
  screenPadding: spacing[6], // 24px
  sectionGap: spacing[8], // 32px
  cardGap: spacing[4], // 16px
  elementGap: spacing[3], // 12px

  headerHeight: 64,
  tabBarHeight: 80,
  fabSize: 64,

  // Bottom sheet snap points (percentage)
  bottomSheetSnaps: {
    small: 0.25,
    medium: 0.6,
    large: 0.9,
  },
} as const;

// ============================================
// 🎯 BREAKPOINTS
// ============================================

export const breakpoints = {
  sm: 375, // iPhone SE, small phones
  md: 390, // iPhone 12/13/14 Pro
  lg: 428, // iPhone 14 Pro Max
  xl: 768, // Tablets
} as const;

// ============================================
// 🚗 APP SPECIFIC CONSTANTS
// ============================================

export const vehicleTypes = {
  economy: {
    id: 'economy',
    name: 'Economy',
    icon: '🚙',
    color: colors.text.secondary,
    multiplier: 1,
  },
  comfort: {
    id: 'comfort',
    name: 'Comfort',
    icon: '🚗',
    color: colors.primary[500],
    multiplier: 1.45,
    badge: '👑 POPÜLER',
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    icon: '🚙',
    color: colors.premium.base,
    multiplier: 2.1,
  },
  xl: {
    id: 'xl',
    name: 'XL',
    icon: '🚐',
    color: colors.accent.base,
    multiplier: 2.5,
  },
} as const;

export const theme = {
  colors,
  gradients,
  typography,
  textStyles,
  spacing,
  borderRadius,
  shadows,
  animation,
  sizes,
  componentStyles,
  layout,
  breakpoints,
  vehicleTypes,
} as const;

export default theme;

// Type exports for TypeScript
export type Theme = typeof theme;
export type Colors = typeof colors;
export type Spacing = typeof spacing;
export type BorderRadius = typeof borderRadius;
