import { Colors } from '@/constants/colors';
import { BlurView } from 'expo-blur';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function TabBarBackground() {
  return (
    <View style={styles.container}>
      <BlurView intensity={80} style={styles.blurView}>
        <View style={styles.background} />
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  blurView: {
    flex: 1,
  },
  background: {
    flex: 1,
    backgroundColor: Colors.white,
    opacity: 0.9,
  },
});
