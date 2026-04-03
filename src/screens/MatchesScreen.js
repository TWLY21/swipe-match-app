import React from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useMatch} from '../context/MatchContext';

function MatchCard({profile}) {
  return (
    <View style={styles.card}>
      <Image source={{uri: profile.image}} style={styles.image} />
      <Text style={styles.name}>{profile.name}</Text>
      <Text style={styles.bio} numberOfLines={2}>
        {profile.bio}
      </Text>
    </View>
  );
}

export default function MatchesScreen() {
  const {matches} = useMatch();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Your Matches</Text>
        <Text style={styles.subtitle}>{matches.length} total match(es)</Text>

        {matches.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No matches yet</Text>
            <Text style={styles.emptyText}>
              Like profiles that like you back to see matches here.
            </Text>
          </View>
        ) : (
          <FlatList
            data={matches}
            keyExtractor={item => item.id}
            numColumns={2}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={styles.row}
            renderItem={({item}) => <MatchCard profile={item} />}
          />
        )}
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
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 4,
    color: '#94A3B8',
  },
  listContent: {
    paddingTop: 14,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  card: {
    width: '48.5%',
    backgroundColor: '#0F172A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    overflow: 'hidden',
    paddingBottom: 10,
  },
  image: {
    width: '100%',
    height: 160,
  },
  name: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
    marginHorizontal: 10,
  },
  bio: {
    marginHorizontal: 10,
    marginTop: 4,
    color: '#94A3B8',
    lineHeight: 18,
    fontSize: 13,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyTitle: {
    color: '#E2E8F0',
    fontSize: 22,
    fontWeight: '700',
  },
  emptyText: {
    marginTop: 8,
    color: '#94A3B8',
    textAlign: 'center',
  },
});
