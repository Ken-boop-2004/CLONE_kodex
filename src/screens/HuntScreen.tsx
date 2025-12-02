import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { GeoCoordinates } from 'react-native-geolocation-service';
import { requestLocationPermission, getCurrentCoordinates } from '../services/locationService';
import { colors, radii, spacing } from '../constants/theme';
import { generateRandomEncounter, inferBiome, Biome } from '../features/hunt/huntLogic';
import { notifyEncounter } from '../services/notificationService';
import { awardEncounter } from '../features/progression/progressionService';

type Encounter = {
  id: number;
  name: string;
  coordinate: { latitude: number; longitude: number };
  sprite: string | null;
};

export function HuntScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [coords, setCoords] = useState<GeoCoordinates | null>(null);
  const [biome, setBiome] = useState<Biome | null>(null);
  const [encounters, setEncounters] = useState<Encounter[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      const granted = await requestLocationPermission();
      setHasPermission(granted);
      if (!granted) {
        setError('Location permission is required for Hunt mode.');
        return;
      }
      try {
        const position = await getCurrentCoordinates();
        setCoords(position);
        setBiome(inferBiome(position.latitude, position.longitude));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to access GPS.');
      }
    };
    init();
  }, []);

  const region: Region | undefined = useMemo(() => {
    if (!coords) {
      return undefined;
    }
    return {
      latitude: coords.latitude,
      longitude: coords.longitude,
      latitudeDelta: 0.04,
      longitudeDelta: 0.04,
    };
  }, [coords]);

  const handleHunt = async () => {
    if (!coords || !biome) {
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const encounter = await generateRandomEncounter(biome);
      const offsetLat = (Math.random() - 0.5) * 0.01;
      const offsetLon = (Math.random() - 0.5) * 0.01;
      const newEncounter: Encounter = {
        id: encounter.id,
        name: encounter.name,
        sprite: encounter.image,
        coordinate: {
          latitude: coords.latitude + offsetLat,
          longitude: coords.longitude + offsetLon,
        },
      };
      setEncounters((prev) => [newEncounter, ...prev].slice(0, 15));
      notifyEncounter(encounter.name);
      await awardEncounter(biome);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Encounter failed.');
    } finally {
      setLoading(false);
    }
  };

  if (hasPermission === false) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Hunt mode needs GPS permission to run.</Text>
      </View>
    );
  }

  if (!region) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
        <Text style={styles.loadingText}>Locating you...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView style={StyleSheet.absoluteFill} initialRegion={region} showsUserLocation showsMyLocationButton>
        {encounters.map((encounter) => (
          <Marker key={encounter.id + encounter.name} coordinate={encounter.coordinate} title={encounter.name}>
            <View style={styles.marker}>
              <Text style={styles.markerText}>{encounter.name}</Text>
            </View>
          </Marker>
        ))}
      </MapView>

      <View style={styles.overlay}>
        <View style={styles.statusCard}>
          <Text style={styles.biomeLabel}>Biome</Text>
          <Text style={styles.biomeValue}>{biome}</Text>
          <Text style={styles.tip}>
            Move around to discover different biomes. Encounters are based on your surroundings.
          </Text>
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <TouchableOpacity style={styles.huntButton} onPress={handleHunt} disabled={loading}>
          <Text style={styles.huntButtonText}>{loading ? 'Scanning...' : 'Start Hunt'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: spacing.sm,
    color: colors.subtleText,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
  },
  statusCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  biomeLabel: {
    color: colors.subtleText,
    fontSize: 14,
  },
  biomeValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  tip: {
    color: colors.subtleText,
    marginTop: spacing.sm,
  },
  huntButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radii.pill,
    alignItems: 'center',
  },
  huntButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  errorText: {
    color: colors.primaryDark,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  marker: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  markerText: {
    color: '#fff',
  },
});

