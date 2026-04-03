import React, {useEffect, useMemo, useRef} from 'react';
import {
  Animated,
  Dimensions,
  ImageBackground,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;

export default function SwipeCard({profile, onSwipeLeft, onSwipeRight}) {
  const pan = useRef(new Animated.ValueXY()).current;

  useEffect(() => {
    pan.setValue({x: 0, y: 0});
  }, [profile?.id, pan]);

  const rotate = pan.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: ['-14deg', '0deg', '14deg'],
    extrapolate: 'clamp',
  });

  const likeOpacity = pan.x.interpolate({
    inputRange: [0, SWIPE_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = pan.x.interpolate({
    inputRange: [-SWIPE_THRESHOLD, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const cardStyle = useMemo(
    () => [
      styles.card,
      {
        transform: [...pan.getTranslateTransform(), {rotate}],
      },
    ],
    [pan, rotate],
  );

  const completeSwipe = direction => {
    const x = direction === 'right' ? SCREEN_WIDTH * 1.2 : -SCREEN_WIDTH * 1.2;

    Animated.timing(pan, {
      toValue: {x, y: 0},
      duration: 220,
      useNativeDriver: false,
    }).start(() => {
      pan.setValue({x: 0, y: 0});
      if (direction === 'right') {
        onSwipeRight(profile);
      } else {
        onSwipeLeft(profile);
      }
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 6 || Math.abs(gesture.dy) > 6,
      onPanResponderMove: Animated.event([null, {dx: pan.x, dy: pan.y}], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > SWIPE_THRESHOLD) {
          completeSwipe('right');
          return;
        }

        if (gesture.dx < -SWIPE_THRESHOLD) {
          completeSwipe('left');
          return;
        }

        Animated.spring(pan, {
          toValue: {x: 0, y: 0},
          friction: 5,
          useNativeDriver: false,
        }).start();
      },
    }),
  ).current;

  if (!profile) {
    return null;
  }

  return (
    <Animated.View style={cardStyle} {...panResponder.panHandlers}>
      <ImageBackground
        source={{uri: profile.image}}
        style={styles.image}
        imageStyle={styles.imageStyle}>
        <View style={styles.badgeContainer}>
          <Animated.View
            style={[styles.badge, styles.badgeLike, {opacity: likeOpacity}]}>
            <Text style={styles.badgeText}>LIKE</Text>
          </Animated.View>
          <Animated.View
            style={[styles.badge, styles.badgeNope, {opacity: nopeOpacity}]}>
            <Text style={styles.badgeText}>NOPE</Text>
          </Animated.View>
        </View>

        <View style={styles.overlay}>
          <Text style={styles.name}>
            {profile.name}, {profile.age}
          </Text>
          <Text style={styles.bio}>{profile.bio}</Text>
        </View>
      </ImageBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 520,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#1E293B',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: {width: 0, height: 12},
    elevation: 8,
  },
  image: {
    flex: 1,
    justifyContent: 'space-between',
  },
  imageStyle: {
    borderRadius: 24,
  },
  badgeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  badge: {
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
  },
  badgeLike: {
    borderColor: '#22C55E',
  },
  badgeNope: {
    borderColor: '#EF4444',
  },
  badgeText: {
    color: '#F8FAFC',
    fontWeight: '800',
    letterSpacing: 1,
  },
  overlay: {
    padding: 20,
    backgroundColor: 'rgba(2, 6, 23, 0.55)',
  },
  name: {
    color: '#F8FAFC',
    fontSize: 28,
    fontWeight: '800',
  },
  bio: {
    marginTop: 8,
    color: '#CBD5E1',
    fontSize: 16,
    lineHeight: 22,
  },
});
