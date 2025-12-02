import React, { useEffect, useRef, useState } from 'react';
import { Image, PanResponder, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import { colors, radii, spacing } from '../constants/theme';
import { Biome, generateRandomEncounter } from '../features/hunt/huntLogic';

type Rotation = {
  x: number;
  y: number;
  z: number;
};

export function ARExplorerScreen({ navigation }: { navigation: any }) {
  const device = useCameraDevice('back');
  const { hasPermission, requestPermission } = useCameraPermission();
  const cameraRef = useRef<Camera>(null);
  const [rotation, setRotation] = useState<Rotation>({ x: 0, y: 0, z: 0 });
  const [overlay, setOverlay] = useState<{ name: string; image: string | null } | null>(null);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_evt, gestureState) => {
        setRotation({
          x: -gestureState.dy / 50,
          y: gestureState.dx / 50,
          z: 0,
        });
      },
    }),
  ).current;

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  const spawnPokemon = async () => {
    const biomeList: Biome[] = ['urban', 'forest', 'water', 'mountain', 'rural'];
    const pick = biomeList[Math.floor(Math.random() * biomeList.length)];
    const encounter = await generateRandomEncounter(pick);
    setOverlay({ name: encounter.name, image: encounter.image });
  };

  if (!device || !hasPermission) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>AR requires camera permission.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const translateX = rotation.y * 30;
  const translateY = rotation.x * -30;

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <Camera ref={cameraRef} device={device} style={StyleSheet.absoluteFill} isActive photo />
      {overlay?.image && (
        <Image
          source={{ uri: overlay.image }}
          style={[
            styles.overlay,
            {
              transform: [
                { translateX },
                { translateY },
              ],
            },
          ]}
          resizeMode="contain"
        />
      )}
      <View style={styles.overlayUi}>
        <Text style={styles.overlayTitle}>AR Hunt</Text>
        <Text style={styles.overlaySubtitle}>
          Move your device. The Pokémon sprite reacts to gyroscope data for a lightweight AR feel.
        </Text>
        <TouchableOpacity style={styles.button} onPress={spawnPokemon}>
          <Text style={styles.buttonText}>Spawn Pokémon</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('Habitat360')}>
          <Text style={styles.linkButtonText}>Switch to Habitat 360°</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  info: {
    color: colors.subtleText,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  overlay: {
    position: 'absolute',
    bottom: '25%',
    alignSelf: 'center',
    width: 220,
    height: 220,
  },
  overlayUi: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.45)',
    padding: spacing.lg,
    borderRadius: radii.lg,
  },
  overlayTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  overlaySubtitle: {
    color: '#fff',
    marginVertical: spacing.sm,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  linkButton: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  linkButtonText: {
    color: '#fff',
    textDecorationLine: 'underline',
  },
});

