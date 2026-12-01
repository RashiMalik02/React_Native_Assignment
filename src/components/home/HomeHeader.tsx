import { StyleSheet, Text, View } from 'react-native';

import type { StoreInfo } from '@/constants/store-info';
import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

type HomeHeaderProps = {
  info: StoreInfo;
};

/**
 * Brand header: app name + tagline on the first row,
 * campus pickup location + opening hours on the second row.
 * Both rows are horizontal (flexDirection: 'row').
 */
export default function HomeHeader({ info }: HomeHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.brandRow}>
        <View style={styles.brandText}>
          <Text style={styles.appName}>{info.appName.toUpperCase()}</Text>
          <Text style={styles.tagline}>{info.tagline}</Text>
        </View>

        <View style={styles.avatar} accessibilityLabel="Student profile">
          <Text style={styles.avatarEmoji}>🎒</Text>
        </View>
      </View>

      <View style={styles.locationRow}>
        <Text style={styles.locationIcon}>📍</Text>

        <View style={styles.locationText}>
          <Text style={styles.campusName}>{info.campusName} ▾</Text>
          <Text style={styles.pickupPoint} numberOfLines={1}>
            {info.pickupPoint}
          </Text>
        </View>

        <View style={styles.hoursBadge}>
          <Text style={styles.hoursText}>{info.openingHours}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
    borderBottomLeftRadius: Radius.lg,
    borderBottomRightRadius: Radius.lg,
  },
  brandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandText: {
    flex: 1,
    paddingRight: Spacing.md,
  },
  appName: {
    color: Colors.accent,
    fontSize: FontSize.caption,
    fontWeight: '800',
    letterSpacing: 2,
  },
  tagline: {
    color: Colors.onPrimary,
    fontSize: FontSize.headline,
    fontWeight: '700',
    marginTop: Spacing.xs,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: Radius.pill,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarEmoji: {
    fontSize: 24,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryDark,
  },
  locationIcon: {
    fontSize: FontSize.title,
    marginRight: Spacing.sm,
  },
  locationText: {
    flex: 1,
  },
  campusName: {
    color: Colors.onPrimary,
    fontSize: FontSize.bodyLarge,
    fontWeight: '700',
  },
  pickupPoint: {
    color: Colors.onPrimaryMuted,
    fontSize: FontSize.caption,
    marginTop: 2,
  },
  hoursBadge: {
    flexShrink: 0,
    marginLeft: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    backgroundColor: Colors.accent,
  },
  hoursText: {
    color: Colors.onAccent,
    fontSize: FontSize.caption,
    fontWeight: '700',
  },
});
