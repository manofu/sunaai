/**
 * 🚗 VehicleCard Component
 *
 * Araç tipi seçimi için kart komponenti
 * Özellikler:
 * - Seçili/seçili değil state'leri
 * - Animated selection
 * - Price display
 * - ETA ve kapasite bilgisi
 * - Haptic feedback
 */

import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../lib/theme';

export interface VehicleType {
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

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  selected,
  onSelect,
}) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    // Haptic feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Press animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: theme.animation.duration.fast,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: selected ? 1 : 1.02,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    onSelect(vehicle.id);
  };

  return (
    <Animated.View
      style={[
        styles.container,
        selected && styles.selected,
        { transform: [{ scale: scaleAnim }] },
      ]}
    >
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.9}
        style={styles.touchable}
      >
        <View style={styles.content}>
          {/* Left: Icon & Info */}
          <View style={styles.leftSection}>
            <Text style={styles.icon}>{vehicle.icon}</Text>
            <View style={styles.info}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{vehicle.name}</Text>
                {vehicle.badge && (
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badge}>{vehicle.badge}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.meta}>
                {vehicle.eta} · {vehicle.capacity}
              </Text>
            </View>
          </View>

          {/* Right: Price & Arrow */}
          <View style={styles.rightSection}>
            <Text style={styles.price}>₺{vehicle.price.toFixed(2)}</Text>
            <Text style={styles.arrow}>→</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.glass.bgLight,
    borderWidth: 1,
    borderColor: theme.colors.glass.border,
    marginBottom: theme.spacing[3],
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  selected: {
    borderWidth: 2,
    borderColor: theme.colors.primary[500],
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    ...theme.shadows.glow,
  },
  touchable: {
    padding: theme.spacing[4],
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  // Left section
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 32,
    marginRight: theme.spacing[3],
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing[1],
  },
  name: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginRight: theme.spacing[2],
  },
  badgeContainer: {
    backgroundColor: theme.colors.glass.bgDark,
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.borderRadius.sm,
  },
  badge: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.premium.base,
  },
  meta: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
  },

  // Right section
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: theme.spacing[3],
  },
  price: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginRight: theme.spacing[2],
  },
  arrow: {
    fontSize: theme.typography.fontSize.xl,
    color: theme.colors.text.tertiary,
  },
});

export default VehicleCard;
