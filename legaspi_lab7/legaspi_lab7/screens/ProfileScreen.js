import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import DetailRow from '../components/DetailRow';
import {
  capitalize,
  formatDate,
  getFullAddress,
  getFullName,
} from '../utils/formatters';

function InfoCard({ title, children }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export default function ProfileScreen({ route }) {
  const { user } = route.params;
  const location = user.location;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileHeader}>
          <Image
            source={{ uri: user.picture.large }}
            style={styles.photo}
          />
          <Text style={styles.name}>{getFullName(user)}</Text>
          <Text style={styles.subtitle}>
            {location.city}, {location.country}
          </Text>
        </View>

        <InfoCard title="About">
          <DetailRow label="Age" value={`${user.dob.age} years old`} />
          <DetailRow label="Birthday" value={formatDate(user.dob.date)} />
          <DetailRow label="Gender" value={capitalize(user.gender)} />
          <DetailRow label="Address" value={getFullAddress(location)} />
        </InfoCard>

        <InfoCard title="Contact">
          <DetailRow label="Email" value={user.email} />
          <DetailRow label="Phone" value={user.phone} />
          <DetailRow label="Cell" value={user.cell} />
        </InfoCard>

        <InfoCard title="Other">
          <DetailRow label="Username" value={user.login.username} />
          <DetailRow
            label="Registered"
            value={formatDate(user.registered.date)}
          />
          <DetailRow label="Nationality" value={user.nat} />
        </InfoCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f3f5',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  photo: {
    width: 132,
    height: 132,
    borderRadius: 10,
    backgroundColor: '#dddddd',
  },
  name: {
    marginTop: 10,
    color: '#222222',
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 4,
    color: '#666666',
    fontSize: 14,
  },
  infoCard: {
    marginTop: 12,
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    elevation: 2,
  },
  sectionTitle: {
    marginBottom: 8,
    color: '#555555',
    fontSize: 16,
    fontWeight: '700',
  },
});