import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button } from '@/src/components/Button';
import { lightTheme } from '@/src/styles/theme';

export default function HomeScreen() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: lightTheme.colors.background,
      paddingHorizontal: lightTheme.spacing.lg,
      paddingTop: lightTheme.spacing.xl,
    },
    scrollView: {
      flex: 1,
    },
    header: {
      marginBottom: lightTheme.spacing.xl,
    },
    title: {
      fontSize: 32,
      fontWeight: '700',
      color: lightTheme.colors.text,
      marginBottom: lightTheme.spacing.sm,
    },
    subtitle: {
      fontSize: 16,
      color: lightTheme.colors.textSecondary,
    },
    card: {
      backgroundColor: lightTheme.colors.primary,
      borderRadius: lightTheme.borderRadius.lg,
      padding: lightTheme.spacing.lg,
      marginBottom: lightTheme.spacing.md,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#fff',
      marginBottom: lightTheme.spacing.sm,
    },
    cardText: {
      fontSize: 14,
      color: '#fff',
      opacity: 0.9,
    },
    buttonContainer: {
      marginTop: lightTheme.spacing.lg,
      gap: lightTheme.spacing.md,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.subtitle}>Bwshnafa Mobile App</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🚀 Getting Started</Text>
          <Text style={styles.cardText}>
            This is a modern React Native mobile application built with Expo, TypeScript, and
            state management.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>✨ Features</Text>
          <Text style={styles.cardText}>
            • Cross-platform support (iOS & Android){`\n`}
            • TypeScript for type safety{`\n`}
            • Modern UI components{`\n`}
            • API integration
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Get Started" onPress={() => {}} variant="primary" />
          <Button title="Learn More" onPress={() => {}} variant="outline" />
        </View>
      </ScrollView>
    </View>
  );
}