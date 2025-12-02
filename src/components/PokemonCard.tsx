import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { PokemonListItem } from '../api/pokeApi';
import { colors, radii, spacing } from '../constants/theme';
import { formatId } from '../utils/format';
import { ProgressiveImage } from './ProgressiveImage';

type Props = {
  pokemon: PokemonListItem;
  onPress: (pokemon: PokemonListItem) => void;
};

export function PokemonCard({ pokemon, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(pokemon)}>
      <View style={styles.header}>
        <Text style={styles.title}>{pokemon.name.toUpperCase()}</Text>
        <Text style={styles.id}>{formatId(pokemon.id)}</Text>
      </View>
      {pokemon.image ? (
        <ProgressiveImage uri={pokemon.image} style={styles.sprite} />
      ) : (
        <View style={styles.spritePlaceholder}>
          <Text style={styles.placeholderText}>No sprite</Text>
        </View>
      )}
      <View style={styles.tagRow}>
        {pokemon.types.map((type) => (
          <View key={type} style={styles.tag}>
            <Text style={styles.tagText}>{type}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  id: {
    fontSize: 14,
    color: colors.subtleText,
  },
  sprite: {
    width: '100%',
    height: 140,
    marginBottom: spacing.sm,
  },
  spritePlaceholder: {
    height: 140,
    borderRadius: radii.md,
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  placeholderText: {
    color: colors.subtleText,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#ffe0e0',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  tagText: {
    color: colors.primaryDark,
    fontWeight: '600',
  },
});

