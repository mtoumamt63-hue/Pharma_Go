import React from 'react';
import { Platform, View, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/colors';

// Variables pour stocker les composants react-native-maps
// Metro config remplace react-native-maps par un stub sur le web
let MapView: any = null;
let Marker: any = null;
let Polyline: any = null;

// Fonction pour charger react-native-maps
// Sur le web, Metro config fournit déjà un stub
function loadMapsModule() {
  if (MapView !== null) {
    return true; // Déjà chargé
  }
  
  try {
    // Metro config gère le remplacement sur le web
    const maps = require('react-native-maps');
    MapView = maps.default || maps;
    Marker = maps.Marker;
    Polyline = maps.Polyline;
    return true;
  } catch (error) {
    console.warn('react-native-maps not available:', error);
    return false;
  }
}

interface LatLng {
  latitude: number;
  longitude: number;
}

interface PlatformMapProps {
  style?: any;
  initialRegion?: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
  region?: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
  children?: React.ReactNode;
  onRegionChangeComplete?: (region: any) => void;
  showsUserLocation?: boolean;
  showsMyLocationButton?: boolean;
}

interface PlatformMarkerProps {
  coordinate: LatLng;
  title?: string;
  description?: string;
  children?: React.ReactNode;
}

interface PlatformPolylineProps {
  coordinates: LatLng[];
  strokeColor?: string;
  strokeWidth?: number;
}

/**
 * Composant MapView compatible avec toutes les plateformes
 * Sur le web, affiche un placeholder. Sur mobile, utilise react-native-maps
 */
export const PlatformMap = React.forwardRef<any, PlatformMapProps>(({
  style,
  initialRegion,
  region,
  children,
  onRegionChangeComplete,
  showsUserLocation,
  showsMyLocationButton,
}, ref) => {
  // Charger le module maps uniquement si nécessaire (et pas sur web)
  const mapsLoaded = loadMapsModule();
  
  // Sur le web, afficher un placeholder
  if (Platform.OS === 'web' || !mapsLoaded || !MapView) {
    return (
      <View style={[styles.placeholder, style]}>
        <View style={styles.placeholderContent}>
          <Text style={styles.placeholderText}>🗺️</Text>
          <Text style={styles.placeholderLabel}>Carte non disponible sur le web</Text>
          <Text style={styles.placeholderSubtext}>
            Utilisez l'application mobile pour voir la carte
          </Text>
          {initialRegion && (
            <Text style={styles.coordinates}>
              {initialRegion.latitude.toFixed(4)}, {initialRegion.longitude.toFixed(4)}
            </Text>
          )}
        </View>
      </View>
    );
  }

  // Sur mobile, utiliser react-native-maps
  return (
    <MapView
      ref={ref}
      style={style}
      initialRegion={initialRegion}
      region={region}
      onRegionChangeComplete={onRegionChangeComplete}
      showsUserLocation={showsUserLocation}
      showsMyLocationButton={showsMyLocationButton}
    >
      {children}
    </MapView>
  );
});

/**
 * Composant Marker compatible avec toutes les plateformes
 */
export function PlatformMarker({
  coordinate,
  title,
  description,
  children,
}: PlatformMarkerProps) {
  // Charger le module maps si nécessaire
  const mapsLoaded = loadMapsModule();
  
  // Sur le web, ne rien afficher (le MapView placeholder gère déjà l'affichage)
  if (Platform.OS === 'web' || !mapsLoaded || !Marker) {
    return null;
  }

  return (
    <Marker coordinate={coordinate} title={title} description={description}>
      {children}
    </Marker>
  );
}

/**
 * Composant Polyline compatible avec toutes les plateformes
 */
export function PlatformPolyline({
  coordinates,
  strokeColor = Colors.primary,
  strokeWidth = 2,
}: PlatformPolylineProps) {
  // Charger le module maps si nécessaire
  const mapsLoaded = loadMapsModule();
  
  // Sur le web, ne rien afficher
  if (Platform.OS === 'web' || !mapsLoaded || !Polyline) {
    return null;
  }

  return (
    <Polyline
      coordinates={coordinates}
      strokeColor={strokeColor}
      strokeWidth={strokeWidth}
    />
  );
}

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 200,
  },
  placeholderContent: {
    alignItems: 'center',
    padding: 20,
  },
  placeholderText: {
    fontSize: 48,
    marginBottom: 12,
  },
  placeholderLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 12,
  },
  coordinates: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: 'monospace',
  },
});

// Export des types pour compatibilité
export type { LatLng };

