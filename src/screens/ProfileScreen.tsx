import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Share from 'react-native-share';
import { colors, radii, spacing } from '../constants/theme';
import { useProgression } from '../hooks/useProgression';
import { useCaptures } from '../hooks/useCaptures';
import { awardDailyChallenge } from '../features/progression/progressionService';

const dailyTargets = ['fire', 'water', 'grass', 'electric', 'ghost'];

export function ProfileScreen() {
  const { progression, refresh } = useProgression();
  const { captures } = useCaptures();

  const challenge = useMemo(() => {
    const type = dailyTargets[new Date().getDate() % dailyTargets.length];
    return `Find a ${type}-type Pokémon today.`;
  }, []);

  const shareProgress = async () => {
    try {
      await Share.open({
        title: 'My Kodex progress',
        message: `I have ${progression.points} points and ${progression.badges.length} badges in Kodex!`,
      });
    } catch {
      // cancelled
    }
  };

  const completeChallenge = async () => {
    await awardDailyChallenge();
    refresh();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trainer Profile</Text>
      <View style={styles.card}>
        <Text style={styles.metricLabel}>Points</Text>
        <Text style={styles.metricValue}>{progression.points}</Text>
        <Text style={styles.metricHint}>Earn points by discovering Pokémon and completing hunts.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.metricLabel}>Daily challenge</Text>
        <Text style={styles.challengeText}>{challenge}</Text>
        <TouchableOpacity style={styles.button} onPress={completeChallenge}>
          <Text style={styles.buttonText}>Mark complete</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.metricLabel}>Badges</Text>
        {progression.badges.length === 0 && <Text style={styles.metricHint}>Hunt to unlock badges.</Text>}
        <FlatList
          data={progression.badges}
          keyExtractor={(item) => item}
          horizontal
          renderItem={({ item }) => (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item}</Text>
            </View>
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.metricLabel}>Captured Pokémon</Text>
        <Text style={styles.metricValue}>{captures.length}</Text>
        <Text style={styles.metricHint}>Snap Pokémon in AR to grow your gallery.</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={shareProgress}>
        <Text style={styles.buttonText}>Share progress</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radii.lg,
    marginBottom: spacing.md,
  },
  metricLabel: {
    color: colors.subtleText,
    fontSize: 14,
  },
  metricValue: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
  },
  metricHint: {
    color: colors.subtleText,
    marginTop: spacing.sm,
  },
  badge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    marginRight: spacing.sm,
  },
  badgeText: {
    color: '#fff',
    fontWeight: '600',
  },
  challengeText: {
    fontSize: 16,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});

