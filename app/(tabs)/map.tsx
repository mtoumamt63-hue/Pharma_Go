import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    Alert,
    Linking,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { PlatformMap, PlatformMarker, PlatformPolyline, LatLng } from '@/components/PlatformMap';

// const { width, height } = Dimensions.get('window'); // Non utilisé pour l'instant

interface RoutePayload {
  pharmacyLocation?: { latitude: number; longitude: number };
  clientLocation?: { latitude: number; longitude: number };
}

export default function MapScreen() {
  const params = useLocalSearchParams<{ route?: string }>();
  const mapRef = useRef<any>(null);

  const [region, setRegion] = useState({
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  });

  const routeData: RoutePayload | null = useMemo(() => {
    try {
      if (params.route) {
        return JSON.parse(params.route as string);
      }
      return null;
    } catch (e) {
      return null;
    }
  }, [params.route]);

  const hasRoute = !!(routeData?.pharmacyLocation && routeData?.clientLocation);

  useEffect(() => {
    if (!hasRoute || !mapRef.current) return;

    const coords: LatLng[] = [
      routeData!.pharmacyLocation as LatLng,
      routeData!.clientLocation as LatLng,
    ];

    // Fit both markers in view
    setTimeout(() => {
      mapRef.current?.fitToCoordinates(coords, {
        edgePadding: { top: 80, right: 80, bottom: 80, left: 80 },
        animated: true,
      });
    }, 300);
  }, [hasRoute, routeData]);

  const openExternalDirections = () => {
    if (!hasRoute) {
      Alert.alert('Itinéraire', 'Sélectionnez une commande pour obtenir un itinéraire.');
      return;
    }
    const origin = `${routeData!.pharmacyLocation!.latitude},${routeData!.pharmacyLocation!.longitude}`;
    const destination = `${routeData!.clientLocation!.latitude},${routeData!.clientLocation!.longitude}`;
    const url = Platform.select({
      ios: `http://maps.apple.com/?saddr=${origin}&daddr=${destination}&dirflg=d`,
      android: `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`,
      default: `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`,
    });
    Linking.openURL(url!);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Carte</Text>
        <Text style={styles.headerSubtitle}>
          {hasRoute ? 'Itinéraire sélectionné' : 'Aucun itinéraire — sélectionnez une commande'}
        </Text>
      </View>

      {/* Map */}
      <PlatformMap
        ref={mapRef}
        style={styles.map}
        initialRegion={region}
        onRegionChangeComplete={setRegion}
      >
        {hasRoute ? (
          <>
            <PlatformMarker
              coordinate={routeData!.pharmacyLocation as LatLng}
              title="Pharmacie"
              description="Point de départ"
            >
              <View style={[styles.marker, { backgroundColor: '#2E7D32' }]}>
                <Ionicons name="medkit-outline" size={16} color="#fff" />
              </View>
            </PlatformMarker>
            <PlatformMarker
              coordinate={routeData!.clientLocation as LatLng}
              title="Client"
              description="Point d'arrivée"
            >
              <View style={[styles.marker, { backgroundColor: '#D32F2F' }]}>
                <Ionicons name="person-outline" size={16} color="#fff" />
              </View>
            </PlatformMarker>
            <PlatformPolyline
              coordinates={[routeData!.pharmacyLocation as LatLng, routeData!.clientLocation as LatLng]}
              strokeColor={Colors.primary}
              strokeWidth={4}
            />
          </>
        ) : (
          <PlatformMarker coordinate={{ latitude: 48.8566, longitude: 2.3522 }} title="Paris" />
        )}
      </PlatformMap>

      {/* Floating actions */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab} onPress={openExternalDirections}>
          <Ionicons name="navigate-outline" size={22} color="#fff" />
          <Text style={styles.fabText}>Itinéraire</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.fab, { backgroundColor: '#455A64' }]}
          onPress={() => mapRef.current?.animateToRegion(region, 500)}
        >
          <Ionicons name="locate-outline" size={22} color="#fff" />
          <Text style={styles.fabText}>Ma position</Text>
        </TouchableOpacity>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#2E7D32' }]} />
          <Text style={styles.legendText}>Pharmacie</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#D32F2F' }]} />
          <Text style={styles.legendText}>Client</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 10,
    backgroundColor: Colors.background,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  map: {
    flex: 1,
  },
  marker: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(0,0,0,0.2)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 3,
  },
  fabContainer: {
    position: 'absolute',
    right: 16,
    bottom: 32,
    alignItems: 'flex-end',
    gap: 12,
  },
  fab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: 'rgba(0,0,0,0.2)',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 4,
  },
  fabText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
  legend: {
    position: 'absolute',
    left: 16,
    bottom: 32,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: 'rgba(0,0,0,0.2)',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 4,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
    color: Colors.text,
  },
});
