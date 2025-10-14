import { router } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

export default function IndexScreen() {
  useEffect(() => {
    // Attendre un peu avant de rediriger pour s'assurer que le layout est monté
    const timer = setTimeout(() => {
      router.replace('/welcome');
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return <View style={{ flex: 1 }} />;
}
