import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, Text, ActivityIndicator } from 'react-native';
import { colors, radii, spacing } from '../constants/theme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  onClear?: () => void;
  onVoicePress?: () => void;
  isListening?: boolean;
  loading?: boolean;
};

export function SearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder,
  onClear,
  onVoicePress,
  isListening,
  loading,
}: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? 'Search by name, ID, or type'}
        style={styles.input}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        placeholderTextColor={colors.subtleText}
      />
      {value.length > 0 && (
        <TouchableOpacity style={styles.iconButton} onPress={onClear} accessibilityRole="button">
          <Text style={styles.iconText}>×</Text>
        </TouchableOpacity>
      )}
      {onVoicePress && (
        <TouchableOpacity
          style={[styles.iconButton, isListening && styles.activeVoice]}
          onPress={onVoicePress}
          accessibilityRole="button"
        >
          <Text style={styles.iconText}>{isListening ? '🎤' : '🎙️'}</Text>
        </TouchableOpacity>
      )}
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      )}
      <TouchableOpacity style={styles.searchButton} onPress={onSubmit} accessibilityRole="button">
        <Text style={styles.searchButtonText}>Search</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginBottom: spacing.md,
    elevation: 2,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    color: colors.text,
    fontSize: 16,
  },
  iconButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  iconText: {
    fontSize: 18,
  },
  activeVoice: {
    backgroundColor: '#ffe0e0',
    borderRadius: radii.pill,
  },
  loader: {
    paddingHorizontal: spacing.xs,
  },
  searchButton: {
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

