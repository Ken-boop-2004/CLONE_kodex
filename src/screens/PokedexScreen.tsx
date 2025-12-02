import React, { useEffect } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { usePokemonSearch } from '../hooks/usePokemonSearch';
import { SearchBar } from '../components/SearchBar';
import { PokemonCard } from '../components/PokemonCard';
import { SearchFilters } from '../components/SearchFilters';
import { ErrorState } from '../components/ErrorState';
import { useVoiceSearch } from '../hooks/useVoiceSearch';
import { colors, spacing } from '../constants/theme';
import { PokedexStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<PokedexStackParamList, 'Pokedex'>;

export function PokedexScreen({ navigation }: Props) {
  const {
    pokemon,
    loading,
    searching,
    error,
    searchQuery,
    setSearchQuery,
    selectedType,
    setSelectedType,
    search,
    recent,
    availableTypes,
  } = usePokemonSearch();
  const { isListening, transcript, start, stop, error: voiceError } = useVoiceSearch();

  useEffect(() => {
    if (transcript) {
      setSearchQuery(transcript);
      search(transcript);
    }
  }, [transcript, search, setSearchQuery]);

  const handleVoice = () => {
    if (isListening) {
      stop();
    } else {
      start();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pokédex Core</Text>
      <Text style={styles.subtitle}>
        Search Pokémon by name, type, or ID. Tap to open detailed stats and evolution data.
      </Text>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmit={() => search(searchQuery, selectedType ?? undefined)}
        onClear={() => {
          setSearchQuery('');
          search('', selectedType ?? undefined);
        }}
        onVoicePress={handleVoice}
        isListening={isListening}
        loading={searching}
      />

      <SearchFilters
        types={availableTypes}
        activeType={selectedType}
        onSelectType={(type) => {
          setSelectedType(type);
          search(searchQuery, type ?? undefined);
        }}
        recent={recent}
        onRecentPress={(query) => {
          setSearchQuery(query);
          search(query);
        }}
      />

      {voiceError && <Text style={styles.voiceError}>{voiceError}</Text>}
      {error && !loading && <ErrorState message={error} onRetry={() => search(searchQuery)} />}

      <FlatList
        data={pokemon}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) =>
          (
            <PokemonCard
              pokemon={item}
              onPress={(selected) =>
                navigation.navigate('PokemonDetail', {
                  id: selected.id,
                  name: selected.name,
                  image: selected.image,
                })
              }
            />
          )
        }
        refreshControl={
          <RefreshControl
            refreshing={loading || searching}
            onRefresh={() => search(searchQuery, selectedType ?? undefined)}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          !loading && (
            <Text style={styles.empty}>
              No Pokémon found. Try another search or type filter.
            </Text>
          )
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    color: colors.subtleText,
    marginBottom: spacing.lg,
  },
  voiceError: {
    color: colors.primaryDark,
    marginBottom: spacing.sm,
  },
  listContent: {
    paddingBottom: spacing.xl * 2,
  },
  empty: {
    textAlign: 'center',
    marginTop: spacing.lg,
    color: colors.subtleText,
  },
});

