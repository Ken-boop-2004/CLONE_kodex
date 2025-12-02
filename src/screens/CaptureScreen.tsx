import React, { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import { colors, radii, spacing } from '../constants/theme';
import { Biome, generateRandomEncounter } from '../features/hunt/huntLogic';
import { saveCapture } from '../features/capture/captureStore';
import { useCaptures } from '../hooks/useCaptures';

const biomes: Biome[] = ['urban', 'forest', 'water', 'mountain', 'rural'];

export function CaptureScreen() {
  const device = useCameraDevice('back');
  const cameraRef = useRef<Camera>(null);
  const { hasPermission, requestPermission } = useCameraPermission();
  const [overlay, setOverlay] = useState<{ name: string; image: string | null } | null>(null);
  const [isSpawning, setIsSpawning] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { captures, refresh } = useCaptures();

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  const spawnOverlay = async () => {
    setIsSpawning(true);
    try {
      const randomBiome = biomes[Math.floor(Math.random() * biomes.length)];
      const encounter = await generateRandomEncounter(randomBiome);
      setOverlay({ name: encounter.name, image: encounter.image });
    } catch (error) {
      console.warn(error);
    } finally {
      setIsSpawning(false);
    }
  };

  const capture = async () => {
    if (!cameraRef.current || !overlay) {
      return;
    }
    setIsSaving(true);
    try {
      const photo = await cameraRef.current.takePhoto({
        qualityPrioritization: 'balanced',
      });
      await saveCapture({
        pokemonName: overlay.name,
        spriteUri: overlay.image,
        photoUri: `file://${photo.path}`,
      });
      refresh();
    } catch (error) {
      console.warn('Capture failed', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (!device) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Waiting for camera...</Text>
      </View>
    );
  }

  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Camera permission required to capture Pokémon.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={styles.camera}
        device={device}
        isActive
        photo
      />
      {overlay && overlay.image && (
        <Image source={{ uri: overlay.image }} style={styles.overlaySprite} resizeMode="contain" />
      )}

      <View style={styles.controls}>
        <TouchableOpacity style={styles.buttonOutline} onPress={spawnOverlay} disabled={isSpawning}>
          <Text style={styles.buttonOutlineText}>{isSpawning ? 'Spawning...' : 'Spawn Pokémon'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, !overlay && styles.buttonDisabled]}
          onPress={capture}
          disabled={!overlay || isSaving}
        >
          <Text style={styles.buttonText}>{isSaving ? 'Saving...' : 'Capture'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.gallery}>
        <Text style={styles.sectionTitle}>Recent Captures</Text>
        {captures.length === 0 && <Text style={styles.info}>No captures yet. Snap your first!</Text>}
        {captures.map((entry) => (
          <View key={entry.id} style={styles.captureCard}>
            <Text style={styles.captureTitle}>{entry.pokemonName}</Text>
            <Text style={styles.captureSubtitle}>{new Date(entry.capturedAt).toLocaleString()}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  camera: {
    flex: 1,
  },
  overlaySprite: {
    position: 'absolute',
    bottom: '25%',
    alignSelf: 'center',
    width: 200,
    height: 200,
  },
  controls: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radii.pill,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  buttonOutline: {
    flex: 1,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    backgroundColor: 'rgba(255,255,255,0.9)',
    marginHorizontal: spacing.xs,
  },
  buttonOutlineText: {
    color: colors.primary,
    fontWeight: '700',
  },
  gallery: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    maxHeight: 180,
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: spacing.md,
    borderRadius: radii.lg,
  },
  sectionTitle: {
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  captureCard: {
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  captureTitle: {
    fontWeight: '600',
    color: colors.text,
  },
  captureSubtitle: {
    color: colors.subtleText,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  info: {
    color: colors.subtleText,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
});

