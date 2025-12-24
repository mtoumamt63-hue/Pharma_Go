import React, { useState, useEffect, useRef } from 'react';
import { Image, ImageProps, StyleSheet, View, ActivityIndicator } from 'react-native';
import { Colors } from '@/constants/colors';

interface LazyImageProps extends ImageProps {
  source: { uri: string } | number;
  placeholder?: React.ReactNode;
  fallback?: React.ReactNode;
  onLoadStart?: () => void;
  onLoadEnd?: () => void;
  onError?: () => void;
}

/**
 * Composant d'image avec lazy loading et gestion d'erreurs
 */
export function LazyImage({
  source,
  placeholder,
  fallback,
  style,
  onLoadStart,
  onLoadEnd,
  onError,
  ...props
}: LazyImageProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const handleLoadStart = () => {
    if (mountedRef.current) {
      setLoading(true);
      setError(false);
      onLoadStart?.();
    }
  };

  const handleLoadEnd = () => {
    if (mountedRef.current) {
      setLoading(false);
      onLoadEnd?.();
    }
  };

  const handleError = () => {
    if (mountedRef.current) {
      setError(true);
      setLoading(false);
      onError?.();
    }
  };

  if (error && fallback) {
    return <View style={style}>{fallback}</View>;
  }

  return (
    <View style={[styles.container, style]}>
      <Image
        {...props}
        source={source}
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onError={handleError}
        style={[StyleSheet.absoluteFill, { opacity: loading ? 0 : 1 }]}
        resizeMode="cover"
      />
      {loading && (
        <View style={[StyleSheet.absoluteFill, styles.placeholder]}>
          {placeholder || (
            <ActivityIndicator size="small" color={Colors.primary} />
          )}
        </View>
      )}
      {error && !fallback && (
        <View style={[StyleSheet.absoluteFill, styles.errorContainer]}>
          <View style={styles.errorPlaceholder} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.border,
  },
  errorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.border,
  },
  errorPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.border,
  },
});

