import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Alert } from 'react-native';
import { Button } from '@/src/components/Button';
import { lightTheme } from '@/src/styles/theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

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
    form: {
      marginBottom: lightTheme.spacing.lg,
    },
    inputGroup: {
      marginBottom: lightTheme.spacing.md,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: lightTheme.colors.text,
      marginBottom: lightTheme.spacing.sm,
    },
    input: {
      borderWidth: 1,
      borderColor: lightTheme.colors.border,
      borderRadius: lightTheme.borderRadius.md,
      paddingHorizontal: lightTheme.spacing.md,
      paddingVertical: lightTheme.spacing.sm,
      fontSize: 16,
      color: lightTheme.colors.text,
    },
    buttonContainer: {
      marginTop: lightTheme.spacing.lg,
      gap: lightTheme.spacing.md,
    },
  });

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      Alert.alert('Success', 'Login successful!');
      setLoading(false);
    }, 1500);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Welcome back to Bwshnafa</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="your@email.com"
            placeholderTextColor={lightTheme.colors.textSecondary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            editable={!loading}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor={lightTheme.colors.textSecondary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            editable={!loading}
          />
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title={loading ? 'Logging in...' : 'Login'}
          onPress={handleLogin}
          disabled={loading}
        />
        <Button title="Sign Up" onPress={() => {}} variant="outline" />
      </View>
    </ScrollView>
  );
}