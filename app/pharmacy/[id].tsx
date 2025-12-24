import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PlatformMap, PlatformMarker, LatLng } from '@/components/PlatformMap';

const { width } = Dimensions.get('window');

interface PharmacyData {
  id: string;
  name: string;
  address: string;
  distanceKm: number;
  status: 'open' | 'closed';
  image: any;
  hours?: string;
  location?: LatLng;
  phone?: string;
  rating?: number;
  services?: string[];
}

interface Medicine {
  id: string;
  name: string;
  price: number;
  stock: number;
  image?: any;
}

const MOCK_MEDICINES: Medicine[] = [
  { id: 'm1', name: 'Paracetamol 500mg', price: 4.2, stock: 24, image: require('@/assets/images/Logo.png') },
  { id: 'm2', name: 'Ibuprofen 200mg', price: 6.9, stock: 12, image: require('@/assets/images/Logo.png') },
  { id: 'm3', name: 'Vitamine C 1000mg', price: 9.5, stock: 18, image: require('@/assets/images/Logo.png') },
  { id: 'm4', name: 'Sirop Toux Adulte', price: 7.8, stock: 8, image: require('@/assets/images/Logo.png') },
];

export default function PharmacyDetailsScreen() {
  const params = useLocalSearchParams<{ id: string; data?: string }>();

  const pharmacy: PharmacyData | null = useMemo(() => {
    try {
      if (params.data) {
        const data = JSON.parse(params.data as string);
        // Add default location if not provided
        if (!data.location) {
          data.location = { latitude: 48.8566, longitude: 2.3522 };
        }
        return data;
      }
      return null;
    } catch {
      return null;
    }
  }, [params.data]);

  const [cart, setCart] = useState<Record<string, number>>({});
  const [showMap, setShowMap] = useState(false);

  const toggleAdd = (m: Medicine) => {
    setCart((prev) => {
      const qty = prev[m.id] || 0;
      if (qty === 0) return { ...prev, [m.id]: 1 };
      const next = { ...prev };
      delete next[m.id];
      return next;
    });
  };

  const itemCount = Object.keys(cart).length;
  const total = Object.entries(cart).reduce((sum, [id, qty]) => {
    const med = MOCK_MEDICINES.find((x) => x.id === id);
    return sum + (med ? med.price * qty : 0);
  }, 0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pharmacy</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Enhanced Pharmacy Card */}
        <View style={styles.pharmacyCard}>
          <Image source={pharmacy?.image || require('@/assets/images/Logo.png')} style={styles.pharmacyImage} />
          <View style={styles.pharmacyInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.pharmacyName}>{pharmacy?.name || 'Pharmacy'}</Text>
              <View style={[styles.statusDot, { backgroundColor: pharmacy?.status === 'open' ? '#2E7D32' : '#BDBDBD' }]} />
            </View>
            <Text style={styles.pharmacyAddress}>{pharmacy?.address}</Text>
            {!!pharmacy?.hours && <Text style={styles.pharmacyHours}>{pharmacy.hours}</Text>}
            
            {/* Rating and Distance */}
            <View style={styles.pharmacyMeta}>
              {pharmacy?.rating && (
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" size={14} color="#F59E0B" />
                  <Text style={styles.ratingText}>{pharmacy.rating.toFixed(1)}</Text>
                </View>
              )}
              <View style={styles.distanceContainer}>
                <Ionicons name="walk-outline" size={14} color={Colors.textSecondary} />
                <Text style={styles.distanceText}>{pharmacy?.distanceKm} km</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionButton} onPress={() => setShowMap(!showMap)}>
                <Ionicons name="map-outline" size={16} color={Colors.primary} />
                <Text style={styles.actionButtonText}>Voir sur la carte</Text>
              </TouchableOpacity>
              {pharmacy?.phone && (
                <TouchableOpacity style={[styles.actionButton, styles.callButton]}>
                  <Ionicons name="call-outline" size={16} color="#fff" />
                  <Text style={[styles.actionButtonText, styles.callButtonText]}>Appeler</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* Map Section */}
        {showMap && pharmacy?.location && (
          <View style={styles.mapContainer}>
            <Text style={styles.sectionTitle}>Localisation</Text>
            <View style={styles.mapWrapper}>
              <PlatformMap
                style={styles.map}
                initialRegion={{
                  latitude: pharmacy.location.latitude,
                  longitude: pharmacy.location.longitude,
                  latitudeDelta: 0.01,
                  longitudeDelta: 0.01,
                }}
              >
                <PlatformMarker coordinate={pharmacy.location} title={pharmacy.name} description={pharmacy.address}>
                  <View style={styles.mapMarker}>
                    <Ionicons name="medkit-outline" size={20} color="#fff" />
                  </View>
                </PlatformMarker>
              </PlatformMap>
            </View>
          </View>
        )}

        {/* Services Section */}
        {pharmacy?.services && pharmacy.services.length > 0 && (
          <View style={styles.servicesContainer}>
            <Text style={styles.sectionTitle}>Services disponibles</Text>
            <View style={styles.servicesGrid}>
              {pharmacy.services.map((service, index) => (
                <View key={index} style={styles.serviceChip}>
                  <Text style={styles.serviceText}>{service}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Pharmacy Information */}
        <View style={styles.infoContainer}>
          <Text style={styles.sectionTitle}>Informations importantes</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={20} color={Colors.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Horaires d&apos;ouverture</Text>
                <Text style={styles.infoValue}>Lun-Sam: 8h00 - 20h00</Text>
                <Text style={styles.infoValue}>Dim: 9h00 - 19h00</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="shield-checkmark-outline" size={20} color={Colors.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Services disponibles</Text>
                <Text style={styles.infoValue}>• Préparation d&apos;ordonnances</Text>
                <Text style={styles.infoValue}>• Conseil pharmaceutique</Text>
                <Text style={styles.infoValue}>• Livraison à domicile</Text>
                <Text style={styles.infoValue}>• Pharmacie de garde</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="document-text-outline" size={20} color={Colors.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Commandes par ordonnance</Text>
                <Text style={styles.infoValue}>Envoyez une photo de votre ordonnance pour une préparation personnalisée</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="call-outline" size={20} color={Colors.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Contact</Text>
                <Text style={styles.infoValue}>Téléphone: {pharmacy?.phone || '01 23 45 67 89'}</Text>
                <Text style={styles.infoValue}>Email: contact@pharmacie-centrale.fr</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Send Prescription Button */}
        <TouchableOpacity 
          style={styles.prescriptionButton}
          onPress={() => router.push('/(tabs-client)/home')}
        >
          <Ionicons name="camera" size={24} color="#fff" />
          <Text style={styles.prescriptionButtonText}>Envoyer une ordonnance</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12 },
  backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
  content: { padding: 16, paddingBottom: 80 },

  pharmacyCard: { backgroundColor: Colors.white, borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: Colors.shadow, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 3 },
  pharmacyImage: { width: 80, height: 80, borderRadius: 12, alignSelf: 'center', marginBottom: 12 },
  pharmacyInfo: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  pharmacyName: { fontSize: 18, fontWeight: '700', color: Colors.text, flex: 1, marginRight: 8 },
  pharmacyAddress: { fontSize: 14, color: Colors.textSecondary, marginBottom: 4 },
  pharmacyHours: { fontSize: 13, color: Colors.textSecondary, marginBottom: 12 },
  statusDot: { width: 12, height: 12, borderRadius: 6 },
  
  pharmacyMeta: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 16 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: 14, fontWeight: '600', color: Colors.text },
  distanceContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  distanceText: { fontSize: 14, color: Colors.textSecondary },
  
  actionButtons: { flexDirection: 'row', gap: 12 },
  actionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: Colors.primary },
  actionButtonText: { color: Colors.primary, fontWeight: '600' },
  callButton: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  callButtonText: { color: '#fff' },

  mapContainer: { marginBottom: 16 },
  mapWrapper: { height: 200, borderRadius: 12, overflow: 'hidden', backgroundColor: '#EAF1FF' },
  map: { flex: 1 },
  mapMarker: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', shadowColor: 'rgba(0,0,0,0.2)', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.5, shadowRadius: 3, elevation: 3 },

  servicesContainer: { marginBottom: 16 },
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  serviceChip: { backgroundColor: '#F0F9FF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: '#E0F2FE' },
  serviceText: { fontSize: 12, color: Colors.primary, fontWeight: '600' },

  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 10 },

  infoContainer: { marginBottom: 20 },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12
  },
  infoContent: {
    flex: 1
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8
  },
  infoValue: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
    lineHeight: 20
  },

  prescriptionButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 18,
    borderRadius: 16,
    marginTop: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  prescriptionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700'
  },
});
