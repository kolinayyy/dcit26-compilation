import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function UserCard({ user, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View profile for ${user.name.first} ${user.name.last}`}
      onPress={onPress}
      style={styles.container}
    >
      <Image source={{ uri: user.picture.large }} style={styles.photo} />
      <Text style={styles.name}>
        {user.name.first} {user.name.last}
      </Text>
      <Text style={styles.hint}>Tap to view profile</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 18,
  },
  photo: {
    width: 150,
    height: 150,
    borderRadius: 8,
    backgroundColor: '#dddddd',
  },
  name: {
    marginTop: 10,
    color: '#222222',
    fontSize: 20,
    fontWeight: '700',
  },
  hint: {
    marginTop: 5,
    color: '#777777',
    fontSize: 13,
  },
});