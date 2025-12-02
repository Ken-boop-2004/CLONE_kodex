import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { CachedSearch } from '../services/cacheService';
import { colors, radii, spacing } from '../constants/theme';

type Props = {
  types: string[];
  activeType: string | null;
  onSelectType: (type: string | null) => void;
  recent: CachedSearch[];
  onRecentPress: (query: string) => void;
};

export function SearchFilters({ types, activeType, onSelectType, recent, onRecentPress }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Filter by type</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
        <TouchableOpacity
          style={[styles.chip, !activeType && styles.chipActive]}
          onPress={() => onSelectType(null)}
        >
          <Text style={[styles.chipText, !activeType && styles.chipTextActive]}>All</Text>
        </TouchableOpacity>
        {types.map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.chip, activeType === type && styles.chipActive]}
            onPress={() => onSelectType(type)}
          >
            <Text style={[styles.chipText, activeType === type && styles.chipTextActive]}>
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {recent.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Recent searches</Text>
          <View style={styles.recentContainer}>
            {recent.map((entry) => (
              <TouchableOpacity
                key={entry.timestamp}
                onPress={() => onRecentPress(entry.query)}
                style={styles.recentItem}
              >
                <Text style={styles.recentText}>{entry.query}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontWeight: '700',
    marginBottom: spacing.xs,
    color: colors.subtleText,
  },
  row: {
    flexGrow: 0,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    marginRight: spacing.xs,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.text,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#fff',
  },
  recentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  recentItem: {
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  recentText: {
    color: colors.subtleText,
  },
});

