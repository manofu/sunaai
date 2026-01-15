# 🎨 Design System - RideShare App

Modern, genç ve dinamik bir araç çağırma uygulaması için tasarım sistemi.

## 🌈 Renk Paleti

### Primary Colors - Gradient Magic

```typescript
// Ana marka renkleri - Vibrant Purple/Blue gradient
primary: {
  50:  '#F5F3FF',  // Ultra light tints
  100: '#EDE9FE',
  200: '#DDD6FE',
  300: '#C4B5FD',
  400: '#A78BFA',
  500: '#8B5CF6',  // Primary base
  600: '#7C3AED',  // Primary dark
  700: '#6D28D9',
  800: '#5B21B6',
  900: '#4C1D95',
}

// Gradient combinations
gradients: {
  primary: 'linear-gradient(135deg, #6B5CE7 0%, #4F46E5 100%)',
  success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
  premium: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
  danger: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
}
```

### Secondary & Accent Colors

```typescript
// Electric Green - Success, Active states
success: {
  light: '#6EE7B7',
  base:  '#10B981',
  dark:  '#059669',
}

// Neon Yellow/Orange - Premium features
premium: {
  light: '#FCD34D',
  base:  '#F59E0B',
  dark:  '#D97706',
}

// Hot Pink - Accent, CTAs
accent: {
  light: '#F9A8D4',
  base:  '#EC4899',
  dark:  '#DB2777',
}

// Electric Blue - Info, Links
info: {
  light: '#7DD3FC',
  base:  '#0EA5E9',
  dark:  '#0284C7',
}
```

### Dark Mode Palette (Default)

```typescript
// Background layers
background: {
  primary:   '#0F172A',  // Slate-900 - Ana arka plan
  secondary: '#1E293B',  // Slate-800 - Kartlar, paneller
  tertiary:  '#334155',  // Slate-700 - Hover states
  elevated:  '#475569',  // Slate-600 - Elevated elements
}

// Text colors
text: {
  primary:   '#F8FAFC',  // Slate-50 - Ana metin
  secondary: '#CBD5E1',  // Slate-300 - İkincil metin
  tertiary:  '#94A3B8',  // Slate-400 - Placeholder, disabled
  inverse:   '#1E293B',  // Slate-800 - Light bg üzerinde
}

// Glassmorphism
glass: {
  bg: 'rgba(30, 41, 59, 0.7)',      // Slate-800 70% opacity
  border: 'rgba(148, 163, 184, 0.2)', // Slate-400 20% opacity
  blur: '16px',                        // Backdrop blur
}
```

## 📝 Typography

### Font Families

```typescript
fonts: {
  heading: 'SF Pro Display, Inter, system-ui, sans-serif',
  body:    'SF Pro Text, Inter, system-ui, sans-serif',
  mono:    'SF Mono, Menlo, Monaco, monospace',
}
```

### Font Sizes & Scale

```typescript
fontSize: {
  xs:   '12px',  // 0.75rem - Small labels
  sm:   '14px',  // 0.875rem - Body small
  base: '16px',  // 1rem - Body base
  lg:   '18px',  // 1.125rem - Body large
  xl:   '20px',  // 1.25rem - Small headings
  '2xl': '24px', // 1.5rem - H3
  '3xl': '30px', // 1.875rem - H2
  '4xl': '36px', // 2.25rem - H1
  '5xl': '48px', // 3rem - Display large
  '6xl': '64px', // 4rem - Hero text
}

fontWeight: {
  normal:   400,
  medium:   500,
  semibold: 600,
  bold:     700,
  black:    900,
}
```

### Typography Styles

```typescript
// Heading styles
h1: {
  fontSize: '36px',
  fontWeight: 700,
  lineHeight: 1.2,
  letterSpacing: '-0.02em',
}

h2: {
  fontSize: '30px',
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '-0.01em',
}

h3: {
  fontSize: '24px',
  fontWeight: 600,
  lineHeight: 1.4,
}

// Body styles
bodyLarge: {
  fontSize: '18px',
  fontWeight: 500,
  lineHeight: 1.6,
}

body: {
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: 1.6,
}

bodySmall: {
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: 1.5,
}

// Special styles
caption: {
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
}

price: {
  fontFamily: 'mono',
  fontSize: '24px',
  fontWeight: 700,
  letterSpacing: '-0.01em',
}
```

## 📏 Spacing & Layout

### Spacing Scale

```typescript
spacing: {
  0:   '0px',
  1:   '4px',    // 0.25rem
  2:   '8px',    // 0.5rem
  3:   '12px',   // 0.75rem
  4:   '16px',   // 1rem - Base unit
  5:   '20px',   // 1.25rem
  6:   '24px',   // 1.5rem
  8:   '32px',   // 2rem
  10:  '40px',   // 2.5rem
  12:  '48px',   // 3rem
  16:  '64px',   // 4rem
  20:  '80px',   // 5rem
  24:  '96px',   // 6rem
}
```

### Border Radius

```typescript
borderRadius: {
  none: '0px',
  sm:   '8px',   // Small buttons, inputs
  md:   '12px',  // Cards, modals
  lg:   '16px',  // Large cards
  xl:   '24px',  // Bottom sheets
  '2xl': '32px', // Extra large
  full: '9999px', // Pills, circular
}
```

### Shadows & Elevation

```typescript
shadows: {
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
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
}
```

## 🎬 Animations & Transitions

### Animation Timings

```typescript
animation: {
  // Durations
  fast:     150,  // ms - Quick feedback
  normal:   300,  // ms - Standard transitions
  slow:     500,  // ms - Complex animations
  slower:   800,  // ms - Page transitions

  // Easing curves
  easeIn:     'cubic-bezier(0.4, 0, 1, 1)',
  easeOut:    'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut:  'cubic-bezier(0.4, 0, 0.2, 1)',
  spring:     'spring(1, 100, 10, 0)',  // Reanimated spring

  // Spring configs
  springConfig: {
    damping: 15,
    mass: 1,
    stiffness: 100,
    overshootClamping: false,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },
}
```

### Common Animations

```typescript
// Fade in
fadeIn: {
  from: { opacity: 0 },
  to: { opacity: 1 },
  duration: 300,
}

// Slide up (Bottom Sheet)
slideUp: {
  from: { transform: [{ translateY: 1000 }] },
  to: { transform: [{ translateY: 0 }] },
  duration: 500,
  easing: 'spring',
}

// Scale (Button press)
scale: {
  from: { transform: [{ scale: 1 }] },
  to: { transform: [{ scale: 0.95 }] },
  duration: 150,
}

// Shimmer (Loading)
shimmer: {
  from: { opacity: 0.5 },
  to: { opacity: 1 },
  duration: 1000,
  loop: true,
  easing: 'easeInOut',
}
```

## 🎨 Component Patterns

### Glassmorphism Card

```typescript
glassCard: {
  backgroundColor: 'rgba(30, 41, 59, 0.7)',
  borderWidth: 1,
  borderColor: 'rgba(148, 163, 184, 0.2)',
  borderRadius: 16,
  backdropFilter: 'blur(16px)', // iOS only
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.3,
  shadowRadius: 16,
  elevation: 8,
}
```

### Gradient Button

```typescript
gradientButton: {
  height: 56,
  borderRadius: 16,
  paddingHorizontal: 24,
  background: 'linear-gradient(135deg, #6B5CE7 0%, #4F46E5 100%)',
  shadowColor: '#6B5CE7',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.4,
  shadowRadius: 12,
  elevation: 6,
}
```

### Input Field

```typescript
input: {
  height: 56,
  backgroundColor: 'rgba(30, 41, 59, 0.5)',
  borderWidth: 1,
  borderColor: 'rgba(148, 163, 184, 0.3)',
  borderRadius: 12,
  paddingHorizontal: 16,
  fontSize: 16,
  color: '#F8FAFC',

  // Focus state
  focusState: {
    borderColor: '#8B5CF6',
    borderWidth: 2,
    shadowColor: '#8B5CF6',
    shadowOpacity: 0.3,
    shadowRadius: 8,
  }
}
```

## 🎯 Interactive States

### Button States

```typescript
buttonStates: {
  default: {
    opacity: 1,
    transform: [{ scale: 1 }],
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
    haptic: 'impactLight',
  },

  disabled: {
    opacity: 0.5,
    backgroundColor: '#334155',
  },

  loading: {
    opacity: 0.7,
    // Show spinner
  }
}
```

### Card States

```typescript
cardStates: {
  default: {
    borderColor: 'rgba(148, 163, 184, 0.2)',
    transform: [{ scale: 1 }],
  },

  selected: {
    borderColor: '#8B5CF6',
    borderWidth: 2,
    shadowColor: '#8B5CF6',
    shadowOpacity: 0.5,
    transform: [{ scale: 1.02 }],
    haptic: 'impactMedium',
  },

  hover: {
    backgroundColor: 'rgba(30, 41, 59, 0.9)',
    transform: [{ scale: 1.01 }],
  }
}
```

## 🔧 Usage Guidelines

### Do's ✅

- Dark mode öncelikli tasarım
- Yüksek kontrast oranları (WCAG AA minimum)
- Gradient'ları aksan ve CTA'larda kullan
- Glassmorphism'i kartlar ve overlay'lerde kullan
- Spring animasyonları dokunma etkileşimlerinde
- Haptic feedback her önemli aksiyonda
- Micro-interactions ile UI'ı canlı tut

### Don'ts ❌

- Çok fazla gradient kullanma (UI karmaşıklaşır)
- Glassmorphism'i okunabilir içerik üzerinde kullanma
- 300ms'den uzun basit animasyonlar
- Düşük kontrast metin renkleri
- Çok fazla shadow/glow efekti
- Haptic feedback her tıklamada (sadece önemli aksiyonlar)

## 📱 Screen Breakpoints

```typescript
breakpoints: {
  sm: 375,  // iPhone SE, small phones
  md: 390,  // iPhone 12/13/14 Pro
  lg: 428,  // iPhone 14 Pro Max
  xl: 768,  // Tablets
}
```

## 🎨 Icon System

- **Style**: Lucide React Native (line icons)
- **Size Scale**: 16, 20, 24, 28, 32px
- **Stroke Width**: 2px (default), 2.5px (bold)
- **Color**: Inherit from parent or theme

---

**Version**: 1.0.0
**Last Updated**: 2026-01-09
**Design Lead**: RideShare UI Team
