import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

export default function ActionButtons({onDislike, onLike, disabled}) {
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.button, styles.dislike, disabled && styles.disabled]}
        onPress={onDislike}
        disabled={disabled}>
        <Text style={styles.dislikeLabel}>Dislike</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.like, disabled && styles.disabled]}
        onPress={onLike}
        disabled={disabled}>
        <Text style={styles.likeLabel}>Like</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 18,
    marginBottom: 6,
  },
  button: {
    minWidth: 132,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
  },
  dislike: {
    backgroundColor: '#450A0A',
    borderColor: '#7F1D1D',
  },
  like: {
    backgroundColor: '#052E16',
    borderColor: '#166534',
  },
  dislikeLabel: {
    color: '#FCA5A5',
    fontSize: 16,
    fontWeight: '700',
  },
  likeLabel: {
    color: '#86EFAC',
    fontSize: 16,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.5,
  },
});
