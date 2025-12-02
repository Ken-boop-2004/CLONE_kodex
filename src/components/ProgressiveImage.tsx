import React, { useState } from 'react';
import { ActivityIndicator, Image, ImageProps, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

type Props = ImageProps & {
  uri: string;
};

export function ProgressiveImage({ uri, style, ...rest }: Props) {
  const [loading, setLoading] = useState(true);

  if (!uri) {
    return (
      <View style={[styles.container, style]}>
        <Text style={styles.placeholder}>No artwork</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator color={colors.primary} />
        </View>
      )}
      <Image
        source={{ uri }}
        resizeMode="contain"
        onLoadEnd={() => setLoading(false)}
        style={[StyleSheet.absoluteFill, style]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loader: {
    position: 'absolute',
    zIndex: 1,
  },
  placeholder: {
    color: colors.subtleText,
  },
});

