import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FallbackComponentProps } from '../types';

/**
 * Default fallback UI component displayed when an error occurs
 * Shows error details in development mode and a simple message in production
 */
export function DefaultFallback({
  error,
  errorType,
  errorInfo,
  resetError,
}: FallbackComponentProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>⚠️</Text>
        </View>

        <Text style={styles.title}>Oops! Something went wrong</Text>
        <Text style={styles.subtitle}>
          We're sorry for the inconvenience. The app encountered an unexpected error.
        </Text>

        <ScrollView style={styles.errorDetailsContainer}>
          <View style={styles.errorSection}>
            <Text style={styles.errorLabel}>Error Type:</Text>
            <Text style={styles.errorText}>{errorType}</Text>
          </View>

          <View style={styles.errorSection}>
            <Text style={styles.errorLabel}>Error Message:</Text>
            <Text style={styles.errorText}>{error.message || 'Unknown error'}</Text>
          </View>

          {error.stack && (
            <View style={styles.errorSection}>
              <Text style={styles.errorLabel}>Stack Trace:</Text>
              <Text style={styles.stackTrace}>{error.stack}</Text>
            </View>
          )}

          {errorInfo && (
            <View style={styles.errorSection}>
              <Text style={styles.errorLabel}>Additional Info:</Text>
              <Text style={styles.stackTrace}>
                {typeof errorInfo === 'string'
                  ? errorInfo
                  : JSON.stringify(errorInfo, null, 2)}
              </Text>
            </View>
          )}
        </ScrollView>

        <TouchableOpacity style={styles.button} onPress={resetError}>
          <Text style={styles.buttonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 20,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#dc3545',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  errorDetailsContainer: {
    maxHeight: 300,
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  errorSection: {
    marginBottom: 15,
  },
  errorLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#495057',
    marginBottom: 5,
  },
  errorText: {
    fontSize: 14,
    color: '#dc3545',
    fontFamily: 'monospace',
  },
  stackTrace: {
    fontSize: 12,
    color: '#6c757d',
    fontFamily: 'monospace',
    lineHeight: 18,
  },
  button: {
    backgroundColor: '#007bff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  devNote: {
    fontSize: 12,
    color: '#6c757d',
    marginTop: 20,
    fontStyle: 'italic',
    textAlign: 'center',
  },
});

