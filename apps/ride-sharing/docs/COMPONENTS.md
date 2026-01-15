# 🧩 Component Documentation - RideShare App

Tüm UI componentleri ve kullanım kılavuzu.

---

## 📦 UI Components

### 💎 GlassCard

Glassmorphism efektiyle modern kart komponenti.

**Konum**: `components/ui/GlassCard.tsx`

**Props:**
```typescript
interface GlassCardProps {
  children: React.ReactNode;
  intensity?: 'light' | 'medium' | 'dark';
  blurEnabled?: boolean;
  style?: StyleProp<ViewStyle>;
}
```

**Kullanım:**
```tsx
import { GlassCard } from '../components/ui/GlassCard';

<GlassCard intensity="medium">
  <Text>İçerik burada</Text>
</GlassCard>
```

**Özellikler:**
- ✅ iOS'da native blur (BlurView)
- ✅ Android'de semi-transparent fallback
- ✅ 3 farklı yoğunluk seviyesi
- ✅ Özelleştirilebilir stil

---

### 🎨 GradientButton

Gradient background'lu modern buton komponenti.

**Konum**: `components/ui/GradientButton.tsx`

**Props:**
```typescript
interface GradientButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'success' | 'premium' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  hapticEnabled?: boolean;
}
```

**Kullanım:**
```tsx
import { GradientButton } from '../components/ui/GradientButton';

<GradientButton
  title="ARAÇ ÇAĞIR"
  onPress={handlePress}
  variant="primary"
  size="lg"
  loading={isLoading}
/>
```

**Variants:**
- `primary`: Purple → Blue gradient
- `success`: Green gradient
- `premium`: Yellow/Orange gradient
- `danger`: Red gradient

**Sizes:**
- `sm`: 40px height
- `md`: 48px height
- `lg`: 56px height (default)
- `xl`: 64px height

---

### 🚗 VehicleCard

Araç tipi seçimi için kart komponenti.

**Konum**: `components/ride/VehicleCard.tsx`

**Props:**
```typescript
interface VehicleType {
  id: string;
  name: string;
  icon: string;
  eta: string; // "2-3 dk"
  capacity: string; // "4 kişi"
  price: number;
  badge?: string; // "👑 POPÜLER"
}

interface VehicleCardProps {
  vehicle: VehicleType;
  selected: boolean;
  onSelect: (vehicleId: string) => void;
}
```

**Kullanım:**
```tsx
import { VehicleCard } from '../components/ride/VehicleCard';

const vehicle = {
  id: 'comfort',
  name: 'Comfort',
  icon: '🚗',
  eta: '2-3 dk',
  capacity: '4 kişi',
  price: 65.0,
  badge: '👑 POPÜLER',
};

<VehicleCard
  vehicle={vehicle}
  selected={selectedId === vehicle.id}
  onSelect={handleSelect}
/>
```

**Özellikler:**
- ✅ Seçili/seçili değil state'leri
- ✅ Animated selection (scale + glow)
- ✅ Haptic feedback
- ✅ Badge desteği
- ✅ Price display

**States:**
- **Default**: Semi-transparent background, subtle border
- **Selected**: Purple border, glow shadow, slightly scaled
- **Pressed**: Scale down animation

---

## 📱 Screens

### 🏠 HomeScreen

Ana harita ve konum seçimi ekranı.

**Konum**: `screens/HomeScreen.tsx`

**Özellikler:**
- Full-screen map placeholder
- Glassmorphism search card
- Pickup & destination inputs
- Favorite locations (horizontal scroll)
- FAB menu button

**State:**
```typescript
const [pickup, setPickup] = useState('');
const [destination, setDestination] = useState('');
```

**Favorite Location Structure:**
```typescript
{
  id: string;
  icon: string; // Emoji
  name: string;
  address: string;
}
```

---

### 🚗 VehicleSelectionScreen

Araç tipi seçimi ve fiyatlandırma ekranı.

**Konum**: `screens/VehicleSelectionScreen.tsx`

**Özellikler:**
- Map with route placeholder
- Bottom sheet layout
- Route information (distance, duration)
- Vehicle type cards
- CTA button with dynamic price

**State:**
```typescript
const [selectedVehicleId, setSelectedVehicleId] = useState('comfort');
```

---

## 🎨 Theme System

### Kullanım

```tsx
import { theme } from '../lib/theme';

// Colors
backgroundColor: theme.colors.background.primary,
color: theme.colors.text.primary,

// Spacing
padding: theme.spacing[4], // 16px
margin: theme.spacing[6], // 24px

// Border Radius
borderRadius: theme.borderRadius.lg, // 16px

// Typography
fontSize: theme.typography.fontSize.base, // 16px
fontWeight: theme.typography.fontWeight.bold, // 700

// Shadows
...theme.shadows.lg,
```

### Gradient Kullanımı

```tsx
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../lib/theme';

<LinearGradient
  colors={theme.gradients.primary}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 1 }}
  style={styles.gradient}
>
  {/* Content */}
</LinearGradient>
```

---

## 🎬 Animations

### Haptic Feedback

```tsx
import * as Haptics from 'expo-haptics';

// Light impact (subtle)
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

// Medium impact (standard)
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

// Heavy impact (strong)
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
```

### Scale Animation

```tsx
import { Animated } from 'react-native';
import { theme } from '../lib/theme';

const scaleAnim = useRef(new Animated.Value(1)).current;

// Press effect
const handlePress = () => {
  Animated.sequence([
    Animated.timing(scaleAnim, {
      toValue: 0.98,
      duration: theme.animation.duration.fast,
      useNativeDriver: true,
    }),
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }),
  ]).start();
};

<Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
  {/* Content */}
</Animated.View>
```

### Spring Animation (Reanimated)

```tsx
import Animated, {
  useAnimatedStyle,
  withSpring
} from 'react-native-reanimated';
import { theme } from '../lib/theme';

const animatedStyle = useAnimatedStyle(() => ({
  transform: [{
    scale: withSpring(selected ? 1.02 : 1, theme.animation.spring)
  }],
}));
```

---

## 🎯 Best Practices

### Component Yapısı

```tsx
/**
 * Component açıklaması
 * Özellikler ve kullanım notları
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '../lib/theme';

interface MyComponentProps {
  // Props tanımları
}

export const MyComponent: React.FC<MyComponentProps> = ({
  // Props destructuring
}) => {
  // Hooks
  // State
  // Handlers

  return (
    <View style={styles.container}>
      {/* JSX */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // Theme değerlerini kullan
    padding: theme.spacing[4],
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.background.primary,
  },
});

export default MyComponent;
```

### Style Organization

```tsx
const styles = StyleSheet.create({
  // 1. Container/layout styles
  container: {},
  content: {},

  // 2. Element styles
  header: {},
  title: {},
  subtitle: {},

  // 3. State styles
  selected: {},
  disabled: {},

  // 4. Size variants
  sizeSm: {},
  sizeMd: {},
  sizeLg: {},
});
```

### Naming Conventions

- **Components**: PascalCase (`GlassCard`, `VehicleCard`)
- **Props**: camelCase (`onSelect`, `isSelected`)
- **Styles**: camelCase (`container`, `headerTitle`)
- **Constants**: UPPER_SNAKE_CASE (`MOCK_VEHICLES`)
- **Files**: PascalCase for components (`HomeScreen.tsx`)

---

## 🔧 Gelecek Eklemeler

### Planlanmış Componentler

- [ ] **DriverInfoCard** - Sürücü bilgileri kartı
- [ ] **RouteMap** - React Native Maps entegrasyonu
- [ ] **LoadingOverlay** - Sürücü arama overlay'i
- [ ] **RatingModal** - Yolculuk sonrası değerlendirme
- [ ] **PaymentMethodCard** - Ödeme yöntemi seçimi
- [ ] **TripHistoryCard** - Geçmiş yolculuklar
- [ ] **BottomSheet** - @gorhom/bottom-sheet wrapper
- [ ] **SearchInput** - Otomatik tamamlamalı arama
- [ ] **PriceEstimate** - Fiyat tahmin componenti
- [ ] **ETA Counter** - Countdown timer

### Planlanmış Ekranlar

- [ ] **DriverTrackingScreen** - Sürücü takip ekranı
- [ ] **RideInProgressScreen** - Aktif yolculuk ekranı
- [ ] **RatingScreen** - Değerlendirme ekranı
- [ ] **ProfileScreen** - Kullanıcı profili
- [ ] **PaymentScreen** - Ödeme yöntemleri
- [ ] **TripHistoryScreen** - Yolculuk geçmişi
- [ ] **SettingsScreen** - Ayarlar

---

## 📚 Kaynaklar

- [Design System](./DESIGN_SYSTEM.md)
- [Wireframes](./WIREFRAMES.md)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [NativeWind](https://www.nativewind.dev/)

---

**Version**: 1.0.0
**Last Updated**: 2026-01-09
