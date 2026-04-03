# Swipe Match App Native (without Expo Go)

Pure React Native CLI version of the swipe-based matching.

## Location
`C:\Users\User\Projects\swipe-match-app-native`

## Stack
- React Native CLI
- JavaScript
- React Navigation (Bottom Tabs)
- Context API
- Local mock data

## Included Features
- Home swipe screen with profile card stack
- Swipe left/right gestures
- Like / Dislike action buttons
- Match detection using `likedByUser` mock flag
- "It's a Match" modal popup
- Matches screen with saved matches
- Profile screen for current user
- Empty state + reshuffle deck

## Structure
```txt
src/
  screens/
    HomeScreen.js
    MatchesScreen.js
    ProfileScreen.js
  components/
    SwipeCard.js
    MatchModal.js
    ActionButtons.js
  navigation/
    AppNavigator.js
  data/
    profiles.js
  context/
    MatchContext.js
  utils/
    shuffle.js
  assets/
```

## Run (No Expo Go)
```bash
cd "C:\Users\User\Projects\swipe-match-app-native"
npm install
npm run android
```

For iOS (macOS only):
```bash
npm run ios
```

## Notes
- This project does not require Expo Go.
- Native folders (`android/`, `ios/`) are included and ready for extension.
- Existing Expo prototype remains at `C:\Users\User\Projects\swipe-match-app`.
