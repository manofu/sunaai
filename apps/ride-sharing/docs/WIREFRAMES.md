# 📱 Wireframes & Screen Mockups - RideShare App

Tüm ana ekranların detaylı wireframe'leri ve açıklamaları.

---

## 🗺️ Screen 1: Home / Map Screen

### Layout

```
┌─────────────────────────────────────┐
│ ┌─────────────────────────────────┐ │ ← Status Bar (Transparent)
│ │  9:41 AM         ⚡ 85%  📶     │ │
│ └─────────────────────────────────┘ │
│                                     │
│         [Full Screen Map]           │ ← React Native Maps
│                                     │
│         📍← Current Location        │
│                                     │
│    🚗← Nearby Driver (Animated)     │
│                                     │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │  ╔═══════════════════════════╗  │ │ ← Glassmorphism Card
│ │  ║  📍  Konumunuz nerede?    ║  │ │   Floating on map
│ │  ╚═══════════════════════════╝  │ │
│ │                                 │ │
│ │  ╔═══════════════════════════╗  │ │
│ │  ║  📌  Nereye gidiyorsunuz? ║  │ │
│ │  ╚═══════════════════════════╝  │ │
│ │                                 │ │
│ │  ┌─────────┐ ┌─────────┐       │ │
│ │  │ ⭐ Ev   │ │ 💼 İş   │  ...  │ │ ← Favorite locations
│ │  └─────────┘ └─────────┘       │ │   (Horizontal scroll)
│ └─────────────────────────────────┘ │
│                                     │
│            ┌───────────┐            │
│            │     ☰     │            │ ← FAB Menu Button
│            └───────────┘            │   (Glassmorphism)
└─────────────────────────────────────┘
```

### Elements & Details

**🗺️ Map Area**
- Full-screen interactive map (React Native Maps)
- Dark mode map style
- Current location marker (pulsating blue dot)
- Nearby drivers (animated car icons)
- Subtle zoom controls (bottom right)

**💎 Glass Search Card**
- Position: Floating over map, top area
- Background: `rgba(30, 41, 59, 0.7)` + backdrop blur 16px
- Border: `rgba(148, 163, 184, 0.2)` 1px
- Border radius: 24px
- Padding: 20px
- Shadow: Large soft shadow

**📍 Input Fields**
- Height: 56px
- Border radius: 12px
- Icons: 24px, left aligned
- Placeholder color: `#94A3B8` (slate-400)
- Background: Semi-transparent dark
- Focus state: Purple border + glow

**⭐ Favorite Locations**
- Horizontal ScrollView
- Pill-shaped buttons
- Icon + Label
- Active state: Gradient background
- Tap: Auto-fill destination

**☰ FAB Menu**
- Size: 64x64px
- Border radius: Full (circular)
- Glassmorphism style
- Position: Bottom center, 24px from bottom
- Tap: Opens drawer menu
- Haptic: Medium impact

---

## 📍 Screen 2: Route Selection & Pricing

### Layout (Bottom Sheet)

```
┌─────────────────────────────────────┐
│                                     │
│         [Map with Route]            │ ← Map showing route
│                                     │   From A → B
│         ━━━━━━━━━━━→                │   Polyline
│                                     │
│                                     │
│╔═════════════════════════════════╗ │
│║ ───────────────────────────────  ║ │ ← Bottom Sheet Handle
│║                                  ║ │
│║ Mesafe: 8.4 km  •  Süre: ~18dk  ║ │ ← Route info
│║                                  ║ │
│║ Araç Tipi Seçin                  ║ │ ← Section title
│║                                  ║ │
│║ ┌─────────────────────────────┐ ║ │
│║ │ 🚙 Economy                  │ ║ │ ← Vehicle card
│║ │ 2-3 dk · 4 kişi             │ ║ │   (Swipeable)
│║ │               ₺45.00  →     │ ║ │
│║ └─────────────────────────────┘ ║ │
│║                                  ║ │
│║ ┌─────────────────────────────┐ ║ │
│║ │ 🚗 Comfort    👑 POPÜLER    │ ║ │ ← Selected state
│║ │ 1-2 dk · 4 kişi             │ ║ │   Gradient border
│║ │               ₺65.00  →     │ ║ │   Glow effect
│║ └─────────────────────────────┘ ║ │
│║                                  ║ │
│║ ┌─────────────────────────────┐ ║ │
│║ │ 🚙 Premium                  │ ║ │
│║ │ 3-5 dk · 3 kişi             │ ║ │
│║ │               ₺95.00  →     │ ║ │
│║ └─────────────────────────────┘ ║ │
│║                                  ║ │
│║ ┌─────────────────────────────┐ ║ │
│║ │  ARAÇ ÇAĞIR  ₺65.00         │ ║ │ ← Primary CTA
│║ └─────────────────────────────┘ ║ │   Gradient button
│╚═════════════════════════════════╝ │
└─────────────────────────────────────┘
```

### Elements & Details

**📊 Bottom Sheet**
- Library: `@gorhom/bottom-sheet`
- Snap points: [25%, 60%, 90%]
- Background: Glassmorphism
- Border radius: 24px top corners
- Gesture: Swipe up/down
- Animation: Spring (500ms)

**📏 Route Info Bar**
- Height: 48px
- Background: Subtle dark bg
- Font: Medium, 14px
- Icons: 16px
- Color: Secondary text

**🚗 Vehicle Cards**
- Height: 88px
- Border radius: 16px
- Background: `rgba(30, 41, 59, 0.5)`
- Padding: 16px
- Layout: Horizontal (icon | info | price | arrow)

**Vehicle Card States:**
```typescript
Default: {
  borderWidth: 1,
  borderColor: 'rgba(148, 163, 184, 0.2)',
  backgroundColor: 'rgba(30, 41, 59, 0.5)',
}

Selected: {
  borderWidth: 2,
  borderColor: '#8B5CF6',
  backgroundColor: 'rgba(139, 92, 246, 0.1)',
  shadowColor: '#8B5CF6',
  shadowOpacity: 0.5,
  shadowRadius: 16,
  transform: [{ scale: 1.02 }],
}

Pressed: {
  transform: [{ scale: 0.98 }],
  opacity: 0.8,
}
```

**💰 Price Display**
- Font: Mono, Bold, 18px
- Color: White
- Alignment: Right
- Animation: Count up on selection change

**🔘 CTA Button**
- Height: 64px
- Border radius: 16px
- Background: Primary gradient
- Text: Bold, 18px, White
- Shadow: Glow effect
- Haptic: Heavy impact on press
- Loading state: Spinner + disabled

---

## 🚕 Screen 3: Searching for Driver

### Layout (Overlay)

```
┌─────────────────────────────────────┐
│                                     │
│         [Map with Route]            │
│                                     │
│                                     │
│         ━━━━━━━━━━━→                │
│                                     │
│                                     │
│╔═════════════════════════════════╗ │
│║                                  ║ │
│║         ┌─────────┐              ║ │ ← Loading animation
│║         │    🔍   │              ║ │   Lottie or spinner
│║         │  ⭕️ ⭕️  │              ║ │
│║         └─────────┘              ║ │
│║                                  ║ │
│║    Sürücü aranıyor...            ║ │ ← Status text
│║                                  ║ │
│║    ▓▓▓▓▓▓▓▓░░░░                  ║ │ ← Progress bar
│║                                  ║ │
│║    Ortalama bekleme: ~2 dk       ║ │ ← Info text
│║                                  ║ │
│║                                  ║ │
│║    [ İptal Et ]                  ║ │ ← Cancel button
│║                                  ║ │
│╚═════════════════════════════════╝ │
└─────────────────────────────────────┘
```

### Elements & Details

**🎬 Loading Animation**
- Lottie animation (searching, pulsing)
- Size: 120x120px
- Loop: Continuous
- Colors: Match gradient theme

**📊 Progress Indicator**
- Type: Linear progress bar
- Width: 100%
- Height: 8px
- Background: `rgba(148, 163, 184, 0.2)`
- Fill: Primary gradient
- Animation: Indeterminate or timed

**🔘 Cancel Button**
- Style: Ghost/outline
- Color: Danger (red)
- Height: 48px
- Border: 1px solid
- Haptic: Light impact

---

## 👨‍✈️ Screen 4: Driver Found - Tracking

### Layout

```
┌─────────────────────────────────────┐
│ ← Back       Sürüş Takibi      ⋮   │ ← Header
├─────────────────────────────────────┤
│                                     │
│         [Live Map]                  │
│                                     │
│     📍 (You)                        │
│         ┊                           │
│         ┊  ━━━━━━━►                 │
│         ┊          🚗 Sürücü        │
│                    (Animated)       │
│                                     │
│                                     │
│╔═════════════════════════════════╗ │
│║ ┌─────────────────────────────┐ ║ │
│║ │ ╔═══╗  Mehmet Yılmaz        │ ║ │ ← Driver card
│║ │ ║   ║  ⭐ 4.9 (1,234 yolc.) │ ║ │
│║ │ ╚═══╝  Toyota Corolla       │ ║ │
│║ │        34 ABC 123           │ ║ │
│║ │                             │ ║ │
│║ │        📞          💬        │ ║ │ ← Action buttons
│║ └─────────────────────────────┘ ║ │
│║                                  ║ │
│║ ┌─────────────────────────────┐ ║ │
│║ │ 🕐 2 dakika                 │ ║ │ ← ETA card
│║ │    Sürücü size yaklaşıyor   │ ║ │
│║ │                             │ ║ │
│║ │    ━━━━━━━━━━━━━━━━━━━━    │ ║ │ ← Progress
│║ │    500m uzaklıkta           │ ║ │
│║ └─────────────────────────────┘ ║ │
│║                                  ║ │
│║ ┌─────────────────────────────┐ ║ │
│║ │      Yolculuğu İptal Et     │ ║ │ ← Cancel button
│║ └─────────────────────────────┘ ║ │
│╚═════════════════════════════════╝ │
└─────────────────────────────────────┘
```

### Elements & Details

**🗺️ Live Tracking Map**
- Real-time driver location updates
- Route polyline from driver to pickup
- Animated car marker (rotates with direction)
- Camera follows driver
- Zoom: Auto-adjust to show both points

**👨‍✈️ Driver Info Card**
- Height: Auto (min 120px)
- Border radius: 16px
- Layout:
  - Left: Avatar (64x64px, rounded)
  - Right: Name, rating, vehicle info
- Background: Glassmorphism
- Shadow: Medium

**Driver Info Fields:**
```
Name: Bold, 18px, White
Rating: ⭐ 4.9 • Medium, 14px, Secondary
Trips: (1,234 yolculuk) • Small, 12px, Tertiary
Vehicle: Medium, 14px, Secondary
Plate: Mono, 14px, Secondary
```

**📞 Action Buttons**
- Size: 56x56px (circular)
- Layout: Horizontal, centered
- Spacing: 16px gap
- Icons: 24px
- Background: Semi-transparent dark
- Border: 1px, subtle
- Tap: Native call/message

**⏱️ ETA Card**
- Background: Subtle gradient
- Border: None
- Border radius: 12px
- Padding: 16px
- Animation: Countdown updates

**ETA Display:**
```
Time: Bold, 24px, White (mono)
Status: Medium, 14px, Secondary
Progress: Linear bar, primary color
Distance: Small, 12px, Tertiary
```

---

## 🎉 Screen 5: In Progress / Riding

### Layout

```
┌─────────────────────────────────────┐
│         Yolculuk Devam Ediyor       │
├─────────────────────────────────────┤
│                                     │
│         [Live Map]                  │
│                                     │
│         🚗 (Moving)                 │
│         ━━━━━━━━━━━━━━━━━→          │
│                      📍 Hedef       │
│                                     │
│                                     │
│╔═════════════════════════════════╗ │
│║                                  ║ │
│║ ┌─────────────────────────────┐ ║ │
│║ │  ⏱️  15 dk                   │ ║ │ ← ETA to destination
│║ │     Tahmini varış süresi     │ ║ │
│║ │                             │ ║ │
│║ │  ━━━━━━━━━━━━━━━━░░░░░░    │ ║ │ ← Route progress
│║ │                             │ ║ │
│║ │  📍 4.2 km kaldı            │ ║ │
│║ └─────────────────────────────┘ ║ │
│║                                  ║ │
│║ ┌─────────────────────────────┐ ║ │
│║ │ Mehmet Yılmaz   ⭐ 4.9     │ ║ │ ← Minimal driver info
│║ │ Toyota Corolla              │ ║ │
│║ │                             │ ║ │
│║ │    📞        💬       🆘    │ ║ │ ← Quick actions
│║ └─────────────────────────────┘ ║ │
│║                                  ║ │
│║ ┌─────────────────────────────┐ ║ │
│║ │ 💰 Tahmini Ücret: ₺65.00   │ ║ │ ← Price reminder
│║ └─────────────────────────────┘ ║ │
│╚═════════════════════════════════╝ │
└─────────────────────────────────────┘
```

---

## ✅ Screen 6: Ride Completed - Rating

### Layout

```
┌─────────────────────────────────────┐
│                                     │
│         ✨                          │
│      Yolculuk Tamamlandı!           │
│         ✨                          │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │                                 │ │
│ │      ╔═══╗                      │ │
│ │      ║   ║  Mehmet Yılmaz      │ │
│ │      ╚═══╝                      │ │
│ │                                 │ │
│ │  Sürücünüzü değerlendirin:      │ │
│ │                                 │ │
│ │      ⭐ ⭐ ⭐ ⭐ ⭐              │ │ ← Star rating
│ │                                 │ │
│ │  ┌──────────────────────────┐  │ │
│ │  │ Temiz araç ✨            │  │ │ ← Quick tags
│ │  ├──────────────────────────┤  │ │
│ │  │ Güvenli sürüş 🛡️         │  │ │
│ │  ├──────────────────────────┤  │ │
│ │  │ Kibar 😊                 │  │ │
│ │  └──────────────────────────┘  │ │
│ │                                 │ │
│ │  ┌───────────────────────────┐ │ │
│ │  │ Yorum ekle (isteğe bağlı)│ │ │ ← Comment box
│ │  │                          │ │ │
│ │  └───────────────────────────┘ │ │
│ │                                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ ╔══════════════════════════════╗│ │
│ │ ║ Toplam Ücret:      ₺65.00   ║│ │ ← Payment summary
│ │ ╚══════════════════════════════╝│ │
│ │                                 │ │
│ │ 💳 Kredi Kartı (****1234)      │ │
│ │ ✅ Ödeme alındı                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │         GÖNDER                  │ │ ← Submit button
│ └─────────────────────────────────┘ │
│                                     │
│         [ Daha Sonra ]              │ ← Skip button
│                                     │
└─────────────────────────────────────┘
```

---

## 👤 Screen 7: Profile & Settings

### Layout

```
┌─────────────────────────────────────┐
│ ← Back        Profil           ⚙️   │
├─────────────────────────────────────┤
│                                     │
│ ┌─────────────────────────────────┐ │
│ │                                 │ │
│ │        ╔═══════╗                │ │ ← Profile header
│ │        ║       ║                │ │   Gradient bg
│ │        ║ Photo ║                │ │
│ │        ╚═══════╝                │ │
│ │                                 │ │
│ │      Ahmet Yılmaz               │ │
│ │      +90 555 123 4567           │ │
│ │                                 │ │
│ │      ⭐ 4.8  •  127 yolculuk    │ │
│ │                                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ HESAP                               │
│ ┌─────────────────────────────────┐ │
│ │ 💳 Ödeme Yöntemleri         →  │ │
│ │ 🎫 Promosyon Kodları        →  │ │
│ │ 📜 Yolculuk Geçmişi         →  │ │
│ │ ⭐ Favoriler                →  │ │
│ └─────────────────────────────────┘ │
│                                     │
│ AYARLAR                             │
│ ┌─────────────────────────────────┐ │
│ │ 🔔 Bildirimler              →  │ │
│ │ 🌍 Dil                      →  │ │
│ │ 🛡️ Gizlilik ve Güvenlik     →  │ │
│ │ ❓ Yardım ve Destek         →  │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │      🚪 Çıkış Yap               │ │
│ └─────────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

---

## 🎨 Common UI Patterns

### 🔘 Button Variations

**Primary Button (CTA)**
```
Height: 56px
Border radius: 16px
Background: Gradient (Purple → Blue)
Shadow: Glow effect
Text: Bold, 16px, White
States: Default | Pressed | Loading | Disabled
```

**Secondary Button**
```
Height: 56px
Border radius: 16px
Background: Transparent
Border: 2px, Primary color
Text: Semibold, 16px, Primary
States: Default | Pressed | Disabled
```

**Ghost Button**
```
Height: 48px
Border radius: 12px
Background: Transparent
Border: None
Text: Medium, 14px, Secondary
Underline on press
```

### 💬 Bottom Sheet Variations

1. **Route Selection** - 60% snap point
2. **Filter/Settings** - [40%, 80%] snap points
3. **Full Screen Modal** - 95% snap point
4. **Quick Actions** - 30% snap point

### 🎴 Card Variations

1. **Glassmorphism Card** - Search, inputs
2. **Solid Card** - Driver info, payment
3. **Gradient Card** - Premium features
4. **Outline Card** - Secondary info

---

## 📐 Spacing Reference

```
Screen padding:     24px horizontal
Section gap:        32px
Card gap:           16px
Element gap:        12px
Label-Input gap:    8px
Icon-Text gap:      12px

Header height:      64px
Tab bar height:     80px
Input height:       56px
Button height:      56px (primary), 48px (secondary)
List item height:   64px
```

---

## 🎬 Animation Scenarios

1. **Screen Transitions**: Slide + fade (300ms)
2. **Bottom Sheet**: Spring animation (500ms)
3. **Button Press**: Scale down (150ms)
4. **Card Selection**: Scale up + glow (200ms)
5. **Loading**: Shimmer loop (1000ms)
6. **Success**: Bounce + check (400ms)
7. **Error**: Shake + red flash (300ms)
8. **List Items**: Stagger fade in (100ms delay each)

---

**Design Version**: 1.0.0
**Last Updated**: 2026-01-09
**Created by**: RideShare UI Team
