/**
 * 🏠 HomeScreen - Ana Harita ve Konum Seçimi Ekranı
 *
 * Özellikler:
 * - Full-screen map placeholder
 * - Glassmorphism search card
 * - Favorite locations
 * - FAB menu button
 *
 * Not: Bu bir UI mockup'tır. Gerçek harita entegrasyonu için
 * React Native Maps kullanılacak.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { GlassCard } from '../components/ui/GlassCard';
import { theme } from '../lib/theme';

export const HomeScreen: React.FC = () => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');

  const favoriteLocations = [
    { id: '1', icon: '⭐', name: 'Ev', address: 'Kadıköy, İstanbul' },
    { id: '2', icon: '💼', name: 'İş', address: 'Levent, İstanbul' },
    { id: '3', icon: '🏋️', name: 'Spor', address: 'Nişantaşı' },
  ];

  const handleFavoritePress = (location: typeof favoriteLocations[0]) => {
    setDestination(location.address);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Map Placeholder */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapPlaceholderText}>🗺️</Text>
        <Text style={styles.mapPlaceholderLabel}>
          Harita Entegrasyonu
        </Text>
        <Text style={styles.mapPlaceholderSubtext}>
          React Native Maps buraya gelecek
        </Text>

        {/* Current Location Marker */}
        <View style={styles.currentLocationMarker}>
          <View style={styles.currentLocationDot} />
        </View>
      </View>

      {/* Search Card */}
      <SafeAreaView style={styles.searchCardContainer}>
        <GlassCard style={styles.searchCard} intensity="medium">
          <View style={styles.searchCardContent}>
            {/* Pickup Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>📍</Text>
              <TextInput
                style={styles.input}
                placeholder="Konumunuz nerede?"
                placeholderTextColor={theme.colors.text.tertiary}
                value={pickup}
                onChangeText={setPickup}
              />
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Destination Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>📌</Text>
              <TextInput
                style={styles.input}
                placeholder="Nereye gidiyorsunuz?"
                placeholderTextColor={theme.colors.text.tertiary}
                value={destination}
                onChangeText={setDestination}
              />
            </View>

            {/* Favorite Locations */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.favoritesScroll}
              contentContainerStyle={styles.favoritesContent}
            >
              {favoriteLocations.map((location) => (
                <TouchableOpacity
                  key={location.id}
                  style={styles.favoriteButton}
                  onPress={() => handleFavoritePress(location)}
                >
                  <Text style={styles.favoriteIcon}>{location.icon}</Text>
                  <Text style={styles.favoriteName}>{location.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </GlassCard>
      </SafeAreaView>

      {/* FAB Menu Button */}
      <View style={styles.fabContainer}>
        <GlassCard style={styles.fab} intensity="dark">
          <TouchableOpacity style={styles.fabButton}>
            <Text style={styles.fabIcon}>☰</Text>
          </TouchableOpacity>
        </GlassCard>
      </View>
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
  mapPlaceholderText: {
    fontSize: 80,
    marginBottom: theme.spacing[4],
  },
  mapPlaceholderLabel: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  mapPlaceholderSubtext: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
  },
  currentLocationMarker: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
  currentLocationDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.primary[500],
    borderWidth: 4,
    borderColor: theme.colors.text.primary,
    ...theme.shadows.glow,
  },

  // Search card
  searchCardContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: theme.layout.screenPadding,
  },
  searchCard: {
    marginTop: theme.spacing[4],
  },
  searchCardContent: {
    padding: theme.spacing[5],
  },

  // Inputs
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: theme.sizes.input.lg.height,
    backgroundColor: theme.colors.glass.bgLight,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing[4],
    borderWidth: 1,
    borderColor: theme.colors.glass.border,
  },
  inputIcon: {
    fontSize: 24,
    marginRight: theme.spacing[3],
  },
  input: {
    flex: 1,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.glass.border,
    marginVertical: theme.spacing[3],
  },

  // Favorites
  favoritesScroll: {
    marginTop: theme.spacing[4],
    marginHorizontal: -theme.spacing[2],
  },
  favoritesContent: {
    paddingHorizontal: theme.spacing[2],
  },
  favoriteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
    backgroundColor: theme.colors.glass.bgLight,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.glass.border,
    marginHorizontal: theme.spacing[1],
  },
  favoriteIcon: {
    fontSize: 18,
    marginRight: theme.spacing[2],
  },
  favoriteName: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
  },

  // FAB
  fabContainer: {
    position: 'absolute',
    bottom: theme.spacing[6],
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  fab: {
    width: theme.layout.fabSize,
    height: theme.layout.fabSize,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
  },
  fabButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabIcon: {
    fontSize: 28,
    color: theme.colors.text.primary,
  },
});

export default HomeScreen;
