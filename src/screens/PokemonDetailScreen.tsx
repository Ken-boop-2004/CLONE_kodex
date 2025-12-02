import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Share from 'react-native-share';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  fetchEvolutionChain,
  fetchPokemonDetail,
  fetchSpecies,
  flattenEvolutionChain,
  getFlavorText,
  PokemonDetail,
} from '../api/pokeApi';
import { ProgressiveImage } from '../components/ProgressiveImage';
import { StatMeter } from '../components/StatMeter';
import { colors, radii, spacing } from '../constants/theme';
import { ErrorState } from '../components/ErrorState';
import { formatId, capitalize } from '../utils/format';
import { PokedexStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<PokedexStackParamList, 'PokemonDetail'>;

export function PokemonDetailScreen({ route }: Props) {
  const { id, image } = route.params;
  const [detail, setDetail] = useState<PokemonDetail | null>(null);
  const [flavorText, setFlavorText] = useState('');
  const [evolutions, setEvolutions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const pokemonDetail = await fetchPokemonDetail(id);
        const species = await fetchSpecies(id);
        const chain = await fetchEvolutionChain(species.evolution_chain.url);
        setDetail(pokemonDetail);
        setFlavorText(getFlavorText(species));
        setEvolutions(flattenEvolutionChain(chain.chain));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load Pokémon details');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleShare = async () => {
    if (!detail) {
      return;
    }
    try {
      await Share.open({
        title: `Pokédex entry for ${detail.name}`,
        message: `Check out ${capitalize(detail.name)} ${formatId(detail.id)}\nTypes: ${
          detail.types.map((t) => t.type.name).join(', ') || 'Unknown'
        }\nStats: ${detail.stats.map((stat) => `${stat.stat.name}:${stat.base_stat}`).join(', ')}`,
        url: detail.sprites.front_default ?? image ?? '',
      });
    } catch {
      // user cancelled share
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (error || !detail) {
    return <ErrorState message={error ?? 'Details unavailable'} onRetry={() => {}} />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.name}>{capitalize(detail.name)}</Text>
        <Text style={styles.id}>{formatId(detail.id)}</Text>
        <ProgressiveImage uri={image ?? detail.sprites.front_default ?? ''} style={styles.heroImage} />
        <View style={styles.typeRow}>
          {detail.types.map(({ type }) => (
            <View key={type.name} style={styles.typeChip}>
              <Text style={styles.typeText}>{type.name}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.flavor}>{flavorText}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Stats</Text>
        {detail.stats.map((stat) => (
          <StatMeter key={stat.stat.name} label={stat.stat.name} value={stat.base_stat} />
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Abilities</Text>
        <Text style={styles.sectionBody}>
          {detail.abilities.map(({ ability }) => capitalize(ability.name)).join(', ')}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Evolution Chain</Text>
        <View style={styles.evolutionRow}>
          {evolutions.map((name, index) => (
            <React.Fragment key={name}>
              <View style={styles.evolutionChip}>
                <Text style={styles.evolutionText}>{capitalize(name)}</Text>
              </View>
              {index < evolutions.length - 1 && <Text style={styles.arrow}>→</Text>}
            </React.Fragment>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
        <Text style={styles.shareButtonText}>Share entry</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hero: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radii.lg,
    marginBottom: spacing.lg,
  },
  heroImage: {
    width: 220,
    height: 220,
  },
  name: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
  },
  id: {
    color: colors.subtleText,
    marginBottom: spacing.sm,
  },
  typeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: spacing.sm,
  },
  typeChip: {
    backgroundColor: colors.accent,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
  },
  typeText: {
    fontWeight: '700',
    color: colors.text,
  },
  flavor: {
    textAlign: 'center',
    color: colors.subtleText,
  },
  section: {
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  sectionBody: {
    color: colors.text,
  },
  evolutionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  evolutionChip: {
    backgroundColor: '#ffe0e0',
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  evolutionText: {
    fontWeight: '700',
    color: colors.primaryDark,
  },
  arrow: {
    fontSize: 18,
    color: colors.subtleText,
  },
  shareButton: {
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
});

