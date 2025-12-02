import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing } from '../constants/theme';

type Props = {
  label: string;
  value: number;
  max?: number;
};

export function StatMeter({ label, value, max = 200 }: Props) {
  const width = Math.min((value / max) * 100, 100);
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.bar, { width: `${width}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs / 2,
  },
  label: {
    color: colors.subtleText,
    fontWeight: '600',
  },
  value: {
    color: colors.text,
    fontWeight: '700',
  },
  track: {
    height: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.border,
  },
  bar: {
    height: 8,
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
  },
});

