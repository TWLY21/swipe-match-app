import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import {profiles} from '../data/profiles';
import {shuffleArray} from '../utils/shuffle';

const MatchContext = createContext(null);

function createDeck() {
  return shuffleArray(profiles);
}

export function MatchProvider({children}) {
  const [deck, setDeck] = useState(createDeck);
  const [matches, setMatches] = useState([]);
  const [latestMatch, setLatestMatch] = useState(null);

  const removeFromDeck = useCallback(profileId => {
    setDeck(prevDeck => prevDeck.filter(item => item.id !== profileId));
  }, []);

  const likeProfile = useCallback(
    profile => {
      if (!profile) {
        return;
      }

      removeFromDeck(profile.id);

      if (profile.likedByUser) {
        setMatches(prev => {
          if (prev.some(item => item.id === profile.id)) {
            return prev;
          }
          return [profile, ...prev];
        });
        setLatestMatch(profile);
      }
    },
    [removeFromDeck],
  );

  const skipProfile = useCallback(
    profile => {
      if (!profile) {
        return;
      }
      removeFromDeck(profile.id);
    },
    [removeFromDeck],
  );

  const clearMatchModal = useCallback(() => {
    setLatestMatch(null);
  }, []);

  const resetDeck = useCallback(() => {
    setDeck(createDeck());
    setLatestMatch(null);
  }, []);

  const value = useMemo(
    () => ({
      deck,
      currentProfile: deck[0] || null,
      nextProfile: deck[1] || null,
      remainingCount: deck.length,
      matches,
      latestMatch,
      likeProfile,
      skipProfile,
      clearMatchModal,
      resetDeck,
    }),
    [
      clearMatchModal,
      deck,
      latestMatch,
      likeProfile,
      matches,
      resetDeck,
      skipProfile,
    ],
  );

  return (
    <MatchContext.Provider value={value}>{children}</MatchContext.Provider>
  );
}

export function useMatch() {
  const context = useContext(MatchContext);
  if (!context) {
    throw new Error('useMatch must be used within MatchProvider');
  }
  return context;
}
