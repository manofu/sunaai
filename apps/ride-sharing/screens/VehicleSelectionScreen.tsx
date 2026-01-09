/**
 * 🚗 VehicleSelectionScreen - Araç Tipi Seçimi ve Fiyatlandırma
 *
 * Özellikler:
 * - Bottom sheet ile açılır
 * - Araç tipleri listesi
 * - Fiyat gösterimi
 * - Seçim ve rezervasyon
 *
 * Not: Bu bir UI mockup'tır. Bottom sheet entegrasyonu için
 * @gorhom/bottom-sheet kullanılacak.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { VehicleCard, VehicleType } from '../components/ride/VehicleCard';
import { GradientButton } from '../components/ui/GradientButton';
import { GlassCard } from '../components/ui/GlassCard';
import { theme } from '../lib/theme';

// Mock data
const MOCK_VEHICLES: VehicleType[] = [
  {
    id: 'economy',
    name: 'Economy',
    icon: '🚙',
    eta: '2-3 dk',
    capacity: '4 kişi',
    price: 45.0,
  },
  {
    id: 'comfort',
    name: 'Comfort',
    icon: '🚗',
    eta: '1-2 dk',
    capacity: '4 kişi',
    price: 65.0,
    badge: '👑 POPÜLER',
  },
  {
    id: 'premium',
    name: 'Premium',
    icon: '🚙',
    eta: '3-5 dk',
    capacity: '3 kişi',
    price: 95.0,
  },
  {
    id: 'xl',
    name: 'XL',
    icon: '🚐',
    eta: '4-6 dk',
    capacity: '6 kişi',
    price: 110.0,
  },
];

export const VehicleSelectionScreen: React.FC = () => {
  const [selectedVehicleId, setSelectedVehicleId] = useState('comfort');

  const selectedVehicle = MOCK_VEHICLES.find(
    (v) => v.id === selectedVehicleId
  );

  const handleRequestRide = () => {
    console.log('Ride requested:', selectedVehicle);
    // Burada araç çağırma işlemi yapılacak
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Map Placeholder (behind) */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapEmoji}>🗺️</Text>
        <Text style={styles.mapText}>Rota Haritası</Text>
        <Text style={styles.routeInfo}>━━━━━━━━━━━→</Text>
      </View>

      {/* Bottom Sheet Content */}
      <SafeAreaView style={styles.bottomSheet}>
        <GlassCard style={styles.sheetCard} intensity="dark">
          {/* Handle */}
          <View style={styles.handle} />

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Route Info */}
            <View style={styles.routeInfoCard}>
              <Text style={styles.routeInfoText}>
                Mesafe: <Text style={styles.bold}>8.4 km</Text>  •  Süre:{' '}
                <Text style={styles.bold}>~18dk</Text>
              </Text>
            </View>

            {/* Section Title */}
            <Text style={styles.sectionTitle}>Araç Tipi Seçin</Text>

            {/* Vehicle Cards */}
            {MOCK_VEHICLES.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                selected={selectedVehicleId === vehicle.id}
                onSelect={setSelectedVehicleId}
              />
            ))}

            {/* Spacer for bottom button */}
            <View style={styles.spacer} />
          </ScrollView>

          {/* CTA Button */}
          <View style={styles.ctaContainer}>
            <GradientButton
              title={`ARAÇ ÇAĞIR  ₺${selectedVehicle?.price.toFixed(2) || '0.00'}`}
              onPress={handleRequestRide}
              variant="primary"
              size="xl"
            />
          </View>
        </GlassCard>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },

  // Map placeholder
  mapPlaceholder: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapEmoji: {
    fontSize: 60,
    marginBottom: theme.spacing[2],
  },
  mapText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[3],
  },
  routeInfo: {
    fontSize: theme.typography.fontSize['2xl'],
    color: theme.colors.primary[500],
  },

  // Bottom Sheet
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: '75%',
  },
  sheetCard: {
    borderTopLeftRadius: theme.borderRadius.xl,
    borderTopRightRadius: theme.borderRadius.xl,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },

  // Handle
  handle: {
    width: 40,
    height: 5,
    backgroundColor: theme.colors.glass.border,
    borderRadius: theme.borderRadius.full,
    alignSelf: 'center',
    marginTop: theme.spacing[3],
    marginBottom: theme.spacing[4],
  },

  // Scroll
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing[5],
    paddingBottom: theme.spacing[4],
  },

  // Route info
  routeInfoCard: {
    backgroundColor: theme.colors.glass.bgLight,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing[3],
    marginBottom: theme.spacing[5],
  },
  routeInfoText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  bold: {
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
  },

  // Section
  sectionTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },

  // Spacer
  spacer: {
    height: theme.spacing[4],
  },

  // CTA Button
  ctaContainer: {
    padding: theme.spacing[5],
    paddingTop: theme.spacing[4],
    backgroundColor: theme.colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: theme.colors.glass.border,
  },
});

export default VehicleSelectionScreen;
