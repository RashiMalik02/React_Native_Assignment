import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import HomeHeader from '@/components/home/HomeHeader';
import InfoTile from '@/components/home/InfoTile';
import SearchBar from '@/components/home/SearchBar';
import SectionHeader from '@/components/home/SectionHeader';
import { storeInfo, storePerks } from '@/constants/store-info';
import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

/**
 * CampusStore Home (Assignment 1 – static shell).
 *
 * Layout, top to bottom:
 *   SafeAreaView  → keeps content clear of the notch / status bar
 *   HomeHeader    → brand + campus location (fixed at the top)
 *   ScrollView    → search area and Home sections (scrolls on small phones)
 */
export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <HomeHeader info={storeInfo} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SearchBar />

        <View style={styles.section}>
          <SectionHeader
            title="Shop by Category"
            description="Everything a student needs between lectures, labs and late-night study sessions – picked for campus life and ready for hostel pickup."
          />
          <View style={styles.highlight}>
            <Text style={styles.highlightTitle}>What you can browse</Text>
            <Text style={styles.highlightBody}>
              Stationery · Snacks · Study gear · Bottles · Room essentials
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader
            title="Why CampusStore?"
            description="Made for students, by the campus community."
          />
          <View style={styles.tileRow}>
            {storePerks.map((perk) => (
              <InfoTile key={perk.id} icon={perk.icon} title={perk.title} caption={perk.caption} />
            ))}
          </View>
        </View>

        <Text style={styles.footer}>
          {storeInfo.appName} · {storeInfo.campusName}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primary, // colours the status-bar area to match the navy header
  },
  scroll: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.xl,
    paddingBottom: Spacing.xxl * 2,
  },
  section: {
    marginTop: Spacing.xxl,
  },
  highlight: {
    padding: Spacing.lg,
    borderRadius: Radius.md,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
    backgroundColor: Colors.surface,
  },
  highlightTitle: {
    fontSize: FontSize.bodyLarge,
    fontWeight: '700',
    color: Colors.primary,
  },
  highlightBody: {
    fontSize: FontSize.body,
    lineHeight: 21,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  tileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  footer: {
    marginTop: Spacing.xxl,
    textAlign: 'center',
    fontSize: FontSize.caption,
    color: Colors.placeholder,
  },
});
