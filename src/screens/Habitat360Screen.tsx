import React, { useState } from 'react';
import { Image, PanResponder, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing } from '../constants/theme';

const panoramas = {
  forest: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg',
  desert: 'https://images.pexels.com/photos/247401/pexels-photo-247401.jpeg',
  ocean: 'https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg',
};

type Motion = {
  x: number;
  y: number;
  z: number;
};

export function Habitat360Screen() {
  const [motion, setMotion] = useState<Motion>({ x: 0, y: 0, z: 0 });
  const [habitat, setHabitat] = useState<keyof typeof panoramas>('forest');

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_evt, gesture) => {
        setMotion({
          x: gesture.dy / 100,
          y: gesture.dx / 100,
          z: 0,
        });
      },
    }),
  ).current;

  const translateX = motion.y * 50;
  const translateY = motion.x * 50;

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <Image
        source={{ uri: panoramas[habitat] }}
        style={[
          styles.panorama,
          {
            transform: [
              { translateX },
              { translateY },
            ],
          },
        ]}
        resizeMode="cover"
      />

      <View style={styles.overlay}>
        <Text style={styles.title}>Habitat 360°</Text>
        <Text style={styles.subtitle}>Gyroscope-controlled panoramic view of Pokémon biomes.</Text>
        <View style={styles.habitatRow}>
          {Object.keys(panoramas).map((key) => (
            <Text
              key={key}
              style={[styles.habitatChip, habitat === key && styles.habitatActive]}
              onPress={() => setHabitat(key as keyof typeof panoramas)}
            >
              {key}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  panorama: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: radii.lg,
    padding: spacing.lg,
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: '#fff',
    marginTop: spacing.xs,
  },
  habitatRow: {
    flexDirection: 'row',
    marginTop: spacing.md,
  },
  habitatChip: {
    color: '#fff',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    textTransform: 'capitalize',
    marginRight: spacing.sm,
  },
  habitatActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
});

