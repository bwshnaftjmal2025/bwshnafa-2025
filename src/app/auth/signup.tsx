import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button } from '@/src/components/Button';
import { lightTheme } from '@/src/styles/theme';

export default function SignupScreen() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: lightTheme.colors.background,
      paddingHorizontal: lightTheme.spacing.lg,
      justifyContent: 'center',
    },
    header: {
      marginBottom: lightTheme.spacing.xl,
      alignItems: 'center',
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: lightTheme.colors.text,
      marginBottom: lightTheme.spacing.sm,
    },
    subtitle: {
      fontSize: 14,
      color: lightTheme.colors.textSecondary,
    },
    buttonContainer: {
      marginTop: lightTheme.spacing.lg,
      gap: lightTheme.spacing.md,
    },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join Bwshnafa today</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Sign Up" onPress={() => {}} />
        <Button title="Already have an account? Login" onPress={() => {}} variant="outline" />
      </View>
    </ScrollView>
  );
}