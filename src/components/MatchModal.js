import React from 'react';
import {Image, Modal, Pressable, StyleSheet, Text, View} from 'react-native';

export default function MatchModal({visible, profile, onClose}) {
  if (!profile) {
    return null;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.container}>
          <Text style={styles.title}>It&apos;s a Match!</Text>
          <Text style={styles.subtitle}>
            You and {profile.name} liked each other.
          </Text>

          <Image source={{uri: profile.image}} style={styles.image} />

          <Pressable style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Keep Swiping</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  container: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#0F172A',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    color: '#22D3EE',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 8,
    color: '#CBD5E1',
    fontSize: 15,
    textAlign: 'center',
  },
  image: {
    marginTop: 16,
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 3,
    borderColor: '#22D3EE',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#0EA5E9',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#082F49',
    fontSize: 15,
    fontWeight: '800',
  },
});
