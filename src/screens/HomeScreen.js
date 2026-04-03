import React from 'react';
import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import SwipeCard from '../components/SwipeCard';
import ActionButtons from '../components/ActionButtons';
import MatchModal from '../components/MatchModal';
import {useMatch} from '../context/MatchContext';

export default function HomeScreen() {
  const {
    currentProfile,
    nextProfile,
    remainingCount,
    latestMatch,
    likeProfile,
    skipProfile,
    clearMatchModal,
    resetDeck,
  } = useMatch();

  const handleLike = () => {
    if (currentProfile) {
      likeProfile(currentProfile);
    }
  };

  const handleDislike = () => {
    if (currentProfile) {
      skipProfile(currentProfile);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.subtitle}>
          Swipe profiles and find your matches.
        </Text>

        <View style={styles.deckArea}>
          {currentProfile ? (
            <>
              {nextProfile ? (
                <View style={styles.nextCardPreview}>
                  <Text style={styles.nextCardText}>
                    Up next: {nextProfile.name}
                  </Text>
                </View>
              ) : null}

              <SwipeCard
                profile={currentProfile}
                onSwipeLeft={skipProfile}
                onSwipeRight={likeProfile}
              />

              <ActionButtons
                onDislike={handleDislike}
                onLike={handleLike}
                disabled={!currentProfile}
              />
              <Text style={styles.remainingText}>
                {remainingCount} profile(s) left in this deck
              </Text>
            </>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No more profiles</Text>
              <Text style={styles.emptySubtitle}>
                You have reached the end of this deck.
              </Text>
              <Pressable style={styles.reloadButton} onPress={resetDeck}>
                <Text style={styles.reloadLabel}>Shuffle New Deck</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>

      <MatchModal
        visible={Boolean(latestMatch)}
        profile={latestMatch}
        onClose={clearMatchModal}
      />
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
    paddingBottom: 14,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 15,
    marginTop: 4,
    marginBottom: 12,
  },
  deckArea: {
    flex: 1,
  },
  nextCardPreview: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    height: 520,
    borderRadius: 24,
    backgroundColor: '#1E293B',
    justifyContent: 'flex-end',
    padding: 16,
    transform: [{scale: 0.97}, {translateY: 8}],
  },
  nextCardText: {
    color: '#64748B',
    fontWeight: '600',
  },
  remainingText: {
    textAlign: 'center',
    marginTop: 6,
    color: '#64748B',
    fontSize: 13,
  },
  emptyState: {
    flex: 1,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#1E293B',
    backgroundColor: '#0B1220',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyTitle: {
    color: '#F8FAFC',
    fontSize: 26,
    fontWeight: '800',
  },
  emptySubtitle: {
    marginTop: 8,
    color: '#94A3B8',
    fontSize: 15,
    textAlign: 'center',
  },
  reloadButton: {
    marginTop: 18,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#0EA5E9',
    borderRadius: 12,
  },
  reloadLabel: {
    color: '#082F49',
    fontWeight: '800',
    fontSize: 15,
  },
});
