import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { lightTheme } from '@/src/styles/theme';

export default function ExploreScreen() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: lightTheme.colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: lightTheme.spacing.lg,
    },
    text: {
      fontSize: 18,
      color: lightTheme.colors.text,
      fontWeight: '600',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Explore Screen</Text>
      <Text style={{ color: lightTheme.colors.textSecondary, marginTop: 8 }}>
        Coming soon...
      </Text>
    </View>
  );
}