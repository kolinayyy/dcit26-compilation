import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import UserCard from '../components/UserCard';
import { fetchRandomUser } from '../services/randomUserApi';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUser = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const nextUser = await fetchRandomUser();
      setUser(nextUser);
    } catch (err) {
      setError(err.message || 'Could not load a user. Check your connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        {loading ? (
          <View style={styles.message}>
            <ActivityIndicator size="large" color="#1677d2" />
            <Text style={styles.messageText}>Finding someone…</Text>
          </View>
        ) : error ? (
          <View style={styles.message}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable onPress={loadUser} style={styles.button}>
              <Text style={styles.buttonText}>Try again</Text>
            </Pressable>
          </View>
        ) : user ? (
          <View style={styles.card}>
            <UserCard
              user={user}
              onPress={() => navigation.navigate('Profile', { user })}
            />

            <Pressable onPress={loadUser} style={styles.button}>
              <Text style={styles.buttonText}>Random user</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f3f5',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    alignItems: 'center',
  },
  message: {
    alignItems: 'center',
    padding: 24,
  },
  messageText: {
    marginTop: 12,
    color: '#555555',
  },
  errorText: {
    marginBottom: 14,
    color: '#a32020',
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: '#1683df',
    elevation: 2,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});