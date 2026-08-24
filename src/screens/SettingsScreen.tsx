import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { Button } from '@/src/components/Button';
import { lightTheme } from '@/src/styles/theme';
import { useAppStore } from '@/src/store/app.store';

export default function SettingsScreen() {
  const { isDarkMode, setDarkMode, language, setLanguage } = useAppStore();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: lightTheme.colors.background,
      paddingHorizontal: lightTheme.spacing.lg,
      paddingTop: lightTheme.spacing.lg,
    },
    scrollView: {
      flex: 1,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: lightTheme.colors.text,
      marginBottom: lightTheme.spacing.lg,
    },
    section: {
      marginBottom: lightTheme.spacing.lg,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: lightTheme.colors.text,
      marginBottom: lightTheme.spacing.md,
    },
    settingItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: lightTheme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: lightTheme.colors.border,
    },
    settingLabel: {
      fontSize: 16,
      color: lightTheme.colors.text,
    },
    logoutButton: {
      marginTop: lightTheme.spacing.xl,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Settings</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Dark Mode</Text>
            <Switch
              value={isDarkMode}
              onValueChange={setDarkMode}
              trackColor={{
                false: lightTheme.colors.border,
                true: lightTheme.colors.primary,
              }}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Language</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Current: {language.toUpperCase()}</Text>
            <Text>›</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Profile</Text>
            <Text>›</Text>
          </View>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Privacy & Security</Text>
            <Text>›</Text>
          </View>
        </View>

        <View style={styles.logoutButton}>
          <Button title="Logout" onPress={() => {}} variant="outline" />
        </View>
      </ScrollView>
    </View>
  );
}