import { Animated } from 'react-native';

/**
 * Utilitaires d'animations réutilisables
 */

/**
 * Animation de fade in
 * Retourne l'animation et démarre automatiquement
 */
export function fadeIn(duration: number = 300): Animated.Value {
  const opacity = new Animated.Value(0);
  
  Animated.timing(opacity, {
    toValue: 1,
    duration,
    useNativeDriver: true,
  }).start();

  return opacity;
}

/**
 * Animation de slide in depuis le bas
 */
export function slideInFromBottom(duration: number = 300): Animated.Value {
  const translateY = new Animated.Value(100);
  
  Animated.timing(translateY, {
    toValue: 0,
    duration,
    useNativeDriver: true,
  }).start();

  return translateY;
}

/**
 * Animation de scale
 */
export function scaleIn(duration: number = 300): Animated.Value {
  const scale = new Animated.Value(0);
  
  Animated.spring(scale, {
    toValue: 1,
    friction: 5,
    tension: 80,
    useNativeDriver: true,
  }).start();

  return scale;
}

/**
 * Animation de pulse
 */
export function pulse(scale: Animated.Value, duration: number = 1000): Animated.CompositeAnimation {
  return Animated.loop(
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.1,
        duration: duration / 2,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: duration / 2,
        useNativeDriver: true,
      }),
    ])
  );
}

/**
 * Animation de shake (pour les erreurs)
 */
export function shake(translateX: Animated.Value): Animated.CompositeAnimation {
  return Animated.sequence([
    Animated.timing(translateX, {
      toValue: -10,
      duration: 50,
      useNativeDriver: true,
    }),
    Animated.timing(translateX, {
      toValue: 10,
      duration: 50,
      useNativeDriver: true,
    }),
    Animated.timing(translateX, {
      toValue: -10,
      duration: 50,
      useNativeDriver: true,
    }),
    Animated.timing(translateX, {
      toValue: 0,
      duration: 50,
      useNativeDriver: true,
    }),
  ]);
}

