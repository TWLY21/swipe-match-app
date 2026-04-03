import React from 'react';
import {Image, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {currentUser} from '../data/profiles';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Image source={{uri: currentUser.image}} style={styles.avatar} />

        <Text style={styles.name}>
          {currentUser.name}, {currentUser.age}
        </Text>

        <Text style={styles.bio}>{currentUser.bio}</Text>

        <View style={styles.interestSection}>
          <Text style={styles.sectionTitle}>Interests</Text>
          <View style={styles.interestsWrap}>
            {currentUser.interests.map(interest => (
              <View key={interest} style={styles.badge}>
                <Text style={styles.badgeText}>{interest}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  avatar: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 3,
    borderColor: '#0EA5E9',
  },
  name: {
    marginTop: 14,
    fontSize: 28,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  bio: {
    marginTop: 10,
    color: '#94A3B8',
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 320,
  },
  interestSection: {
    marginTop: 24,
    width: '100%',
  },
  sectionTitle: {
    color: '#E2E8F0',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  interestsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#1E293B',
    borderRadius: 999,
  },
  badgeText: {
    color: '#7DD3FC',
    fontWeight: '600',
    fontSize: 13,
  },
});
