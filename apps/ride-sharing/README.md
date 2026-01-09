# 🚗 RideShare - Modern Ride-Hailing App UI

Modern, genç ve dinamik bir araç çağırma uygulaması arayüzü.

## 🎨 Tasarım Felsefesi

- **Genç & Dinamik**: Vibrant renkler, smooth animasyonlar
- **Kolay Kullanım**: Minimal adım, maksimum verimlilik
- **Farklı**: Glassmorphism, neon aksan, bold tipografi
- **Dark-First**: Modern, göz yormayan karanlık tema

## 📱 Ana Ekranlar

1. **Home/Map Screen** - Ana harita ve konum seçimi
2. **Route Selection** - Bottom sheet ile rota ve araç seçimi
3. **Ride Tracking** - Gerçek zamanlı sürücü takibi
4. **Profile** - Kullanıcı profili ve ayarlar

## 🛠️ Teknoloji Stack'i

- React Native + Expo
- TypeScript
- NativeWind (Tailwind CSS)
- Reanimated (Animasyonlar)
- React Native Maps
- Bottom Sheet (@gorhom/bottom-sheet)
- Lottie Animations

## 📂 Proje Yapısı

```
ride-sharing/
├── docs/              # Tasarım dokümanları ve wireframe'ler
├── components/        # Yeniden kullanılabilir UI componentleri
│   ├── ui/           # Genel UI componentleri
│   ├── ride/         # Ride-specific componentler
│   ├── map/          # Harita componentleri
│   └── driver/       # Sürücü bilgi componentleri
├── screens/          # Ana ekranlar
├── assets/           # Görseller, animasyonlar
└── lib/              # Yardımcı fonksiyonlar, utils
```

## 🎯 Özellikler

- ✅ Glassmorphism UI tasarımı
- ✅ Smooth spring animasyonları
- ✅ Haptic feedback
- ✅ Gradient backgrounds
- ✅ Modern card designs
- ✅ Bottom sheet interactions
- ✅ Skeleton loaders
- ✅ Micro-interactions

## 🚀 Başlangıç

Bu proje şu an UI/UX prototipi aşamasındadır. Componentler ve ekranlar demo/statik verilerle çalışmaktadır.

### Kurulum

Ana Kortix projesinin mobile bağımlılıklarını kullanır:

```bash
cd ../mobile
npm install
```

### Geliştirme

Componentler ve ekranlar bağımsız olarak geliştirilebilir ve test edilebilir.

## 📖 Dokümantasyon

- [Design System](./docs/DESIGN_SYSTEM.md) - Renk paleti, tipografi, spacing
- [Wireframes](./docs/WIREFRAMES.md) - Ekran mockup'ları ve açıklamaları
- [Components](./docs/COMPONENTS.md) - Component kullanım kılavuzu

---

**Status**: 🚧 Active Development - UI Prototype Phase
