import { PrescriptionCamera } from '@/components/PrescriptionCamera';
import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// const { width, height } = Dimensions.get('window'); // Non utilisé pour l'instant

type Pharmacy = {
  id: number;
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
  latitude: number;
  longitude: number;
  note_moyenne: number;
  statut: string;
  horaires_ouverture: any;
  services: any;
  date_creation: string;
  nombre_produits: number;
  nombre_avis: number;
  distance?: number;
};

export default function ClientHomeScreen() {
  const mapRef = useRef<MapView | null>(null);
  const [search, setSearch] = useState('');
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPrescriptionCamera, setShowPrescriptionCamera] = useState(false);
  const [region] = useState({
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  useEffect(() => {
    loadPharmacies();
  }, []);

  const loadPharmacies = async () => {
    setLoading(true);
    try {
      // Simulation de données pour mode démo (backend déconnecté)
      setTimeout(() => {
        setPharmacies([
          {
            id: 1,
            nom: 'Pharmacie Centrale',
            adresse: '123 Avenue des Champs-Élysées, 75008 Paris',
            telephone: '01 23 45 67 89',
            latitude: 48.8566,
            longitude: 2.3522,
            distance: 0.5,
            statut: 'active',
            note_moyenne: 4.5,
            nombre_produits: 1250,
            nombre_avis: 89,
            image: require('@/assets/images/portrait-d-une-pharmacienne-travaillant-dans-la-pharmacie.jpg')
          },
          {
            id: 2,
            nom: 'Pharmacie du Marais',
            adresse: '45 Rue de Rivoli, 75004 Paris',
            telephone: '01 42 78 90 12',
            latitude: 48.8575,
            longitude: 2.3585,
            distance: 0.8,
            statut: 'active',
            note_moyenne: 4.2,
            nombre_produits: 980,
            nombre_avis: 67,
            image: require('@/assets/images/portrait-d-une-pharmacienne-travaillant-dans-la-pharmacie (1).jpg')
          },
          {
            id: 3,
            nom: 'Pharmacie Montmartre',
            adresse: '78 Rue des Abbesses, 75018 Paris',
            telephone: '01 46 06 67 89',
            latitude: 48.8844,
            longitude: 2.3372,
            distance: 2.1,
            statut: 'active',
            note_moyenne: 4.7,
            nombre_produits: 1150,
            nombre_avis: 156,
            image: require('@/assets/images/portrait-d-une-pharmacienne-travaillant-dans-la-pharmacie (2).jpg')
          },
          {
            id: 4,
            nom: 'Pharmacie Saint-Germain',
            adresse: '12 Boulevard Saint-Germain, 75005 Paris',
            telephone: '01 43 54 76 98',
            latitude: 48.8534,
            longitude: 2.3488,
            distance: 1.2,
            statut: 'active',
            note_moyenne: 4.3,
            image: require('@/assets/images/portrait-d-une-femme-travaillant-dans-l-industrie-pharmaceutique.jpg'),
            nombre_produits: 890,
            nombre_avis: 43
          }
        ]);
        setLoading(false);
      }, 1000);
      
    } catch (error) {
      console.error('Erreur chargement pharmacies:', error);
      setPharmacies([]);
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return pharmacies;
    return pharmacies.filter(
      p => p.nom.toLowerCase().includes(q) || p.adresse.toLowerCase().includes(q)
    );
  }, [search, pharmacies]);

  const handlePrescriptionPhoto = (photoUri: string) => {
    // La photo a été prise et envoyée au pharmacien
    console.log('Photo d\'ordonnance prise:', photoUri);
    setShowPrescriptionCamera(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
              <View style={styles.avatarContainer}>
            <Image source={require('@/assets/images/2842748-1.jpg')} style={styles.avatar} />
                <View style={styles.onlineIndicator} />
              </View>
            <View style={styles.headerTextBlock}>
                <Text style={styles.hiText}>Bonjour ! 👋</Text>
                <Text style={styles.lightText}>Trouvez votre pharmacie de confiance</Text>
              </View>
            </View>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="search-outline" size={20} color={Colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="notifications-outline" size={20} color={Colors.text} />
                <View style={styles.notificationBadge}>
                  <Text style={styles.badgeText}>2</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.quickActionItem}
            onPress={() => setShowPrescriptionCamera(true)}
          >
            <View style={[styles.quickActionIcon, { backgroundColor: Colors.success }]}>
              <Ionicons name="camera" size={24} color="#fff" />
            </View>
            <Text style={styles.quickActionText}>Ordonnance</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionItem}>
            <View style={styles.quickActionIcon}>
              <Ionicons name="medkit-outline" size={24} color="#fff" />
            </View>
            <Text style={styles.quickActionText}>Médicaments</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionItem}>
            <View style={styles.quickActionIcon}>
              <Ionicons name="medical-outline" size={24} color="#fff" />
            </View>
            <Text style={styles.quickActionText}>Santé</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionItem}>
            <View style={styles.quickActionIcon}>
              <Ionicons name="heart-outline" size={24} color="#fff" />
            </View>
            <Text style={styles.quickActionText}>Beauté</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
              placeholder="Rechercher une pharmacie..."
            placeholderTextColor={Colors.textSecondary}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')} style={styles.clearButton}>
              <Ionicons name="close-circle" size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          )}
          </View>
        </View>

        {/* Map View */}
        <View style={styles.mapWrapper}>
          <MapView
            ref={mapRef}
            style={styles.map}
            initialRegion={region}
            onMapReady={() => {
              // Fit to markers on mount
              if (pharmacies.length > 0) {
                setTimeout(() => {
                  mapRef.current?.fitToCoordinates(pharmacies.map(p => ({ latitude: p.latitude, longitude: p.longitude })), {
                    edgePadding: { top: 60, right: 60, bottom: 60, left: 60 },
                    animated: true,
                  });
                }, 300);
              }
            }}
          >
            {pharmacies.map((p) => (
              <Marker key={p.id} coordinate={{ latitude: p.latitude, longitude: p.longitude }} title={p.nom} description={p.adresse}>
                <View style={[styles.marker, { backgroundColor: p.statut === 'active' ? '#2E7D32' : '#BDBDBD' }]}>
                  <Ionicons name="medkit-outline" size={14} color="#fff" />
                </View>
              </Marker>
            ))}
          </MapView>
        </View>

        {/* List of Pharmacies */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pharmacies à proximité</Text>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.primary} />
              <Text style={styles.loadingText}>Chargement des pharmacies...</Text>
            </View>
          ) : filtered.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="storefront-outline" size={48} color={Colors.textSecondary} />
              <Text style={styles.emptyText}>Aucune pharmacie trouvée</Text>
            </View>
          ) : (
            filtered.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={styles.card}
                onPress={() => router.push({ pathname: '/pharmacy/[id]', params: { id: p.id, data: JSON.stringify(p) } })}
              >
                <Image source={p.image || require('@/assets/images/Logo.png')} style={styles.cardImage} />
                <View style={{ flex: 1 }}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>{p.nom}</Text>
                    <View style={[styles.statusDot, { backgroundColor: p.statut === 'active' ? '#2E7D32' : '#BDBDBD' }]} />
                  </View>
                  <Text style={styles.cardSubtitle} numberOfLines={1}>{p.adresse}</Text>
                  <View style={styles.cardMeta}>
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <Text style={styles.cardMetaText}>{(p.note_moyenne || 0).toFixed(1)}</Text>
                    <Ionicons name="medkit-outline" size={14} color={Colors.textSecondary} />
                    <Text style={styles.cardMetaText}>{p.nombre_produits || 0} produits</Text>
                    {p.distance && (
                      <>
                        <Ionicons name="walk-outline" size={14} color={Colors.textSecondary} />
                        <Text style={styles.cardMetaText}>{p.distance.toFixed(1)} km</Text>
                      </>
                    )}
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
              </TouchableOpacity>
            ))
          )}
        </View>

      </ScrollView>

      {/* Prescription Camera Modal */}
      {showPrescriptionCamera && (
        <PrescriptionCamera
          onPhotoTaken={handlePrescriptionPhoto}
          onClose={() => setShowPrescriptionCamera(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8FAFC' 
  },
  scrollContent: { 
    paddingBottom: 24 
  },
  
  // Header Styles
  header: { 
    backgroundColor: Colors.primary,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  headerLeft: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    flex: 1 
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: { 
    width: 48, 
    height: 48, 
    borderRadius: 24, 
    backgroundColor: Colors.white,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  headerTextBlock: { 
    marginLeft: 16 
  },
  hiText: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: Colors.white,
    marginBottom: 2,
  },
  lightText: { 
    fontSize: 14, 
    color: 'rgba(255,255,255,0.8)', 
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#EF4444',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '600',
  },

  // Quick Actions
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  quickActionItem: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },

  // Search Styles
  searchContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
  },
  searchBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: Colors.white, 
    borderRadius: 16, 
    paddingHorizontal: 16, 
    paddingVertical: 12, 
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchInput: { 
    flex: 1, 
    fontSize: 16, 
    color: Colors.text,
    fontWeight: '500',
  },
  clearButton: {
    padding: 4,
  },

  // Map Styles
  mapWrapper: { 
    height: 240, 
    borderRadius: 20, 
    overflow: 'hidden', 
    marginHorizontal: 20, 
    marginTop: 4,
    backgroundColor: '#EAF1FF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  map: { 
    flex: 1 
  },
  marker: { 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    alignItems: 'center', 
    justifyContent: 'center', 
    shadowColor: 'rgba(0,0,0,0.3)', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.6, 
    shadowRadius: 6, 
    elevation: 6,
  },

  // Section Styles
  section: { 
    paddingHorizontal: 20, 
    paddingTop: 20 
  },
  sectionTitle: { 
    fontSize: 22, 
    fontWeight: '700', 
    color: Colors.text, 
    marginBottom: 16,
  },

  // Card Styles
  card: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: Colors.white, 
    padding: 16, 
    borderRadius: 20, 
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  cardImage: { 
    width: 60, 
    height: 60, 
    borderRadius: 12, 
    marginRight: 12,
  },
  cardHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between' 
  },
  cardTitle: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: Colors.text, 
    flex: 1, 
    marginRight: 8 
  },
  cardSubtitle: { 
    fontSize: 14, 
    color: Colors.textSecondary, 
    marginTop: 4,
    lineHeight: 18,
  },
  cardMeta: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8, 
    marginTop: 8 
  },
  cardMetaText: { 
    fontSize: 12, 
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  statusDot: { 
    width: 12, 
    height: 12, 
    borderRadius: 6, 
    marginLeft: 8,
  },
  
  // Loading & Empty States
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 16,
    fontWeight: '500',
  },
});
