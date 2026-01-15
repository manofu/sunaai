# 🚀 Implementation Guide - RideShare App

Uygulamayı geliştirmeye devam etmek için adım adım rehber.

---

## ✅ Tamamlanan İşler

### 📐 Tasarım & Planlama
- [x] Design System dokümanı
- [x] Wireframe'ler ve mockup'lar
- [x] Component dokümantasyonu
- [x] Renk paleti ve tipografi
- [x] Spacing ve layout sistemi

### 🧩 Core Components
- [x] GlassCard (Glassmorphism effect)
- [x] GradientButton (4 variant)
- [x] VehicleCard (Selection + animation)
- [x] Theme system (theme.ts)

### 📱 Screens (UI Mockups)
- [x] HomeScreen (Map + Search)
- [x] VehicleSelectionScreen (Bottom sheet layout)

---

## 🎯 Sonraki Adımlar

### Faz 1: Temel Altyapı (1-2 Gün)

#### 1. React Native Expo Entegrasyonu

```bash
cd apps/mobile
# Yeni ekranları mobile app'e entegre et
```

**Yapılacaklar:**
- [ ] `apps/ride-sharing` içeriğini `apps/mobile` içine taşı
- [ ] Routing için Expo Router kullan
- [ ] Navigation yapısını kur

**Dosya yapısı:**
```
apps/mobile/
├── app/
│   ├── (ride)/
│   │   ├── index.tsx          # HomeScreen
│   │   ├── vehicle-select.tsx # VehicleSelectionScreen
│   │   ├── tracking.tsx        # Driver tracking
│   │   └── _layout.tsx
├── components/
│   ├── ui/
│   │   ├── GlassCard.tsx
│   │   ├── GradientButton.tsx
│   │   └── ...
│   └── ride/
│       ├── VehicleCard.tsx
│       └── ...
└── lib/
    └── theme.ts
```

#### 2. React Native Maps Entegrasyonu

**Kurulum:**
```bash
cd apps/mobile
npm install react-native-maps
```

**app.json'a ekle:**
```json
{
  "expo": {
    "plugins": [
      [
        "react-native-maps",
        {
          "ios": {
            "googleMapsApiKey": "YOUR_IOS_KEY"
          },
          "android": {
            "googleMapsApiKey": "YOUR_ANDROID_KEY"
          }
        }
      ]
    ]
  }
}
```

**Kullanım:**
```tsx
import MapView, { Marker, Polyline } from 'react-native-maps';

<MapView
  style={styles.map}
  customMapStyle={darkMapStyle} // Dark theme
  initialRegion={{
    latitude: 41.0082,
    longitude: 28.9784,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  }}
>
  <Marker coordinate={currentLocation} />
</MapView>
```

**Dark Map Style:** Ek dosya ekle: `lib/mapStyles.ts`

#### 3. Konum Servisleri

**Kurulum:**
```bash
expo install expo-location
```

**Kullanım:**
```tsx
import * as Location from 'expo-location';

const getCurrentLocation = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert('Konum izni gerekli');
    return;
  }

  const location = await Location.getCurrentPositionAsync({});
  return location.coords;
};
```

---

### Faz 2: Bottom Sheet & Animasyonlar (1 Gün)

#### 1. Bottom Sheet Kurulumu

**Kurulum:**
```bash
npm install @gorhom/bottom-sheet
npm install react-native-reanimated react-native-gesture-handler
```

**GestureHandlerRootView ekle** (`app/_layout.tsx`):
```tsx
import { GestureHandlerRootView } from 'react-native-gesture-handler';

<GestureHandlerRootView style={{ flex: 1 }}>
  {/* App content */}
</GestureHandlerRootView>
```

**Bottom Sheet Wrapper Component:**
```tsx
// components/ui/BottomSheet.tsx
import BottomSheet from '@gorhom/bottom-sheet';
import { GlassCard } from './GlassCard';

export const RideBottomSheet = ({ children, snapPoints }) => {
  return (
    <BottomSheet
      snapPoints={snapPoints}
      backgroundComponent={GlassCard}
      handleStyle={styles.handle}
    >
      {children}
    </BottomSheet>
  );
};
```

#### 2. Animasyon İyileştirmeleri

**Reanimated kullanarak smooth transitions:**
```tsx
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming
} from 'react-native-reanimated';

// Scale animation
const animatedStyle = useAnimatedStyle(() => ({
  transform: [{
    scale: withSpring(isSelected ? 1.02 : 1)
  }],
}));
```

---

### Faz 3: Backend Entegrasyonu (2-3 Gün)

#### 1. API Service Katmanı

**Dosya:** `lib/api/rideService.ts`

```typescript
export const rideService = {
  // Araç tipleri ve fiyatları getir
  getVehicleTypes: async (from: LatLng, to: LatLng) => {
    const response = await fetch('/api/rides/estimate', {
      method: 'POST',
      body: JSON.stringify({ from, to }),
    });
    return response.json();
  },

  // Araç çağır
  requestRide: async (vehicleType: string, from: LatLng, to: LatLng) => {
    const response = await fetch('/api/rides/request', {
      method: 'POST',
      body: JSON.stringify({ vehicleType, from, to }),
    });
    return response.json();
  },

  // Sürücü konumunu track et
  trackDriver: (rideId: string) => {
    // WebSocket veya SSE ile real-time tracking
    const ws = new WebSocket(`wss://api/rides/${rideId}/track`);
    return ws;
  },
};
```

#### 2. State Management

**React Query kullanımı:**
```bash
npm install @tanstack/react-query
```

```tsx
import { useQuery, useMutation } from '@tanstack/react-query';

// Vehicle types fetch
const { data: vehicles } = useQuery({
  queryKey: ['vehicles', from, to],
  queryFn: () => rideService.getVehicleTypes(from, to),
});

// Ride request
const requestRide = useMutation({
  mutationFn: rideService.requestRide,
  onSuccess: (data) => {
    // Navigate to tracking screen
  },
});
```

#### 3. Real-time Driver Tracking

**WebSocket veya SSE:**
```tsx
useEffect(() => {
  if (!rideId) return;

  const ws = rideService.trackDriver(rideId);

  ws.onmessage = (event) => {
    const driverLocation = JSON.parse(event.data);
    setDriverPosition(driverLocation);
  };

  return () => ws.close();
}, [rideId]);
```

---

### Faz 4: Ek Ekranlar (2-3 Gün)

#### 1. Driver Tracking Screen

**Özellikler:**
- Real-time driver location on map
- Driver info card
- ETA countdown
- Call/Message buttons
- Cancel ride option

**Component:**
```tsx
// screens/DriverTrackingScreen.tsx
export const DriverTrackingScreen = () => {
  const { rideId } = useRoute().params;
  const [driverLocation, setDriverLocation] = useState(null);
  const [eta, setEta] = useState('5 dk');

  return (
    <View>
      <MapView>
        <Marker coordinate={driverLocation} />
        <Marker coordinate={userLocation} />
        <Polyline coordinates={[driverLocation, userLocation]} />
      </MapView>

      <DriverInfoCard driver={driver} eta={eta} />
    </View>
  );
};
```

#### 2. Rating Screen

**Özellikler:**
- Star rating (1-5)
- Quick tags (Temiz, Güvenli, Kibar)
- Comment box
- Payment summary
- Tip option

#### 3. Profile & Settings

**Özellikler:**
- User info
- Payment methods
- Trip history
- Favorites
- Language settings
- Support

---

### Faz 5: Polish & Testing (1-2 Gün)

#### 1. Micro-interactions

- [ ] Skeleton loaders
- [ ] Success animations (Lottie)
- [ ] Error states
- [ ] Empty states
- [ ] Pull to refresh
- [ ] Haptic feedback refinement

#### 2. Accessibility

- [ ] Screen reader support
- [ ] High contrast mode
- [ ] Font scaling
- [ ] Keyboard navigation

#### 3. Performance

- [ ] Image optimization
- [ ] Code splitting
- [ ] Lazy loading
- [ ] Memoization
- [ ] FlatList optimization

#### 4. Testing

```bash
npm install --save-dev @testing-library/react-native jest
```

**Component tests:**
```tsx
import { render, fireEvent } from '@testing-library/react-native';
import { VehicleCard } from '../VehicleCard';

test('selects vehicle on press', () => {
  const onSelect = jest.fn();
  const { getByText } = render(
    <VehicleCard vehicle={mockVehicle} onSelect={onSelect} />
  );

  fireEvent.press(getByText('Comfort'));
  expect(onSelect).toHaveBeenCalledWith('comfort');
});
```

---

## 🛠️ Gerekli API Endpoints

### Backend Requirements

```
POST   /api/rides/estimate
  Body: { from: LatLng, to: LatLng }
  Response: { vehicles: VehicleType[], route: Route }

POST   /api/rides/request
  Body: { vehicleType, from, to }
  Response: { rideId, status }

GET    /api/rides/:rideId
  Response: { ride: Ride, driver: Driver, status }

WS     /api/rides/:rideId/track
  Stream: Real-time driver location updates

POST   /api/rides/:rideId/cancel
  Response: { success, refund }

POST   /api/rides/:rideId/rate
  Body: { rating, tags, comment }
  Response: { success }
```

---

## 📦 Package.json Güncellemeleri

```json
{
  "dependencies": {
    "react-native-maps": "^1.14.0",
    "@gorhom/bottom-sheet": "^5.0.0",
    "expo-location": "~17.0.0",
    "expo-linear-gradient": "~15.0.0",
    "expo-blur": "~15.0.0",
    "expo-haptics": "~15.0.0",
    "react-native-reanimated": "~4.0.0",
    "react-native-gesture-handler": "~2.28.0",
    "@tanstack/react-query": "^5.0.0",
    "zustand": "^5.0.0"
  }
}
```

---

## 🎨 Design Assets Gereksinimi

### Icons & Illustrations

- [ ] Vehicle icons (Economy, Comfort, Premium, XL)
- [ ] Driver avatar placeholder
- [ ] Map markers (custom design)
- [ ] Success/Error animations (Lottie)
- [ ] Loading animations
- [ ] Empty state illustrations

### Lottie Animations

**Kaynaklar:**
- [LottieFiles](https://lottiefiles.com/)
- Search: "car", "location", "success", "loading"

**Kullanım:**
```tsx
import LottieView from 'lottie-react-native';

<LottieView
  source={require('../assets/animations/car-searching.json')}
  autoPlay
  loop
  style={{ width: 120, height: 120 }}
/>
```

---

## 🚧 Bilinen Sınırlamalar

### Şu An Mockup Olanlar

- [ ] Harita (placeholder gösteriliyor)
- [ ] Bottom sheet (statik pozisyon)
- [ ] Gerçek konum servisleri
- [ ] Backend API çağrıları
- [ ] Real-time tracking
- [ ] Ödeme entegrasyonu
- [ ] Bildirimler

### Production İçin Gerekli

- [ ] API keys (Google Maps)
- [ ] Backend deployment
- [ ] Database (Supabase/Firebase)
- [ ] Payment gateway (Stripe/iyzico)
- [ ] Push notifications (Expo Push)
- [ ] Analytics (Firebase/Mixpanel)
- [ ] Error tracking (Sentry)

---

## 📱 Test Cihazları

**Öncelikli:**
- iPhone 14 Pro (iOS 17+)
- Samsung Galaxy S23 (Android 14)

**Ek:**
- iPhone SE (küçük ekran)
- iPad Pro (tablet)
- Pixel 7 Pro (Android)

---

## 🎯 MVP Feature Checklist

### Must Have (MVP)
- [x] Home screen with search
- [x] Vehicle selection
- [ ] Map integration
- [ ] Location services
- [ ] Driver tracking
- [ ] Ride completion
- [ ] Basic rating

### Nice to Have (V1.1)
- [ ] Favorite locations
- [ ] Ride history
- [ ] Multiple payment methods
- [ ] Scheduled rides
- [ ] Split fare
- [ ] Driver tips
- [ ] Promo codes

### Future (V2.0)
- [ ] Multi-stop rides
- [ ] Package delivery
- [ ] Corporate accounts
- [ ] Loyalty program
- [ ] In-app chat
- [ ] Safety features (SOS)
- [ ] Carbon offset

---

## 📞 Yardım & Kaynaklar

### Documentation
- [Expo Docs](https://docs.expo.dev/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [Bottom Sheet](https://gorhom.github.io/react-native-bottom-sheet/)
- [Reanimated](https://docs.swmansion.com/react-native-reanimated/)

### Community
- [Expo Discord](https://chat.expo.dev/)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/expo)
- [React Native Community](https://github.com/react-native-community)

---

**Başarılar! 🚀**

Sorular için: [GitHub Issues](https://github.com/your-repo/issues)
