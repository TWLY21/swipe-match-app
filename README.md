# Swipe Match App Native

React Native CLI swipe-style matching MVP (no Expo Go required).

## Overview

This project is a practical React Native app focused on:

- swipe interactions
- simple matching logic
- clean screen/navigation structure
- Android emulator-based local development

## Stack

- React Native CLI
- JavaScript
- React Navigation (Bottom Tabs)
- Context API
- Local mock data

## Features

- Home swipe screen with profile card stack
- Swipe left/right actions
- Like / Dislike buttons
- Match detection via mock `likedByUser` flag
- "It's a Match" modal
- Matches screen with saved results
- Profile screen for current user
- Empty state + deck reshuffle

## Project Structure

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
```

## Run Locally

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

- This is the native CLI version.
- Expo prototype is separate in `swipe-match-app`.
- Ensure Android SDK/emulator is configured before first run.

## Screenshots

- Add Home screen screenshot
- Add Match modal screenshot
- Add Matches tab screenshot

## License

MIT - see [LICENSE](./LICENSE)
