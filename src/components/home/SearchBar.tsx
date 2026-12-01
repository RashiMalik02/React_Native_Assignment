import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

type SearchBarProps = {
  placeholder?: string;
};

/**
 * Search area for the Home screen.
 *
 * Assignment 1: the TextInput is intentionally *uncontrolled* (no value /
 * onChangeText yet). Assignment 2 will connect it to useState.
 */
export default function SearchBar({
  placeholder = 'Search notebooks, snacks, bottles…',
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={Colors.placeholder}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        accessibilityLabel="Search campus essentials"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  icon: {
    fontSize: FontSize.bodyLarge,
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: FontSize.body,
    color: Colors.textPrimary,
    paddingVertical: 0,
  },
});
