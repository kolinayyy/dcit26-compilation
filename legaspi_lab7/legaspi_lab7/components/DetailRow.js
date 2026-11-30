import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DetailRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || 'Not available'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e6e6e6',
  },
  label: {
    marginBottom: 3,
    color: '#777777',
    fontSize: 12,
    fontWeight: '600',
  },
  value: {
    color: '#222222',
    fontSize: 14,
    lineHeight: 20,
  },
});