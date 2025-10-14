import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { apiService } from '../../services/api';

const { width, height } = Dimensions.get('window');

type DeliveryOrder = {
  id: number;
  numero_commande: string;
  statut: string;
  adresse_livraison: string;
  instructions_livraison?: string;
  latitude_livraison?: number;
  longitude_livraison?: number;
  pharmacie_id: number;
  pharmacie_nom: string;
  pharmacie_adresse: string;
  pharmacie_latitude: number;
  pharmacie_longitude: number;
  client_nom: string;
  client_prenom: string;
};

export default function DeliveryMapScreen() {
  const mapRef = useRef<MapView | null>(null);
  const [orders, setOrders] = useState<DeliveryOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<DeliveryOrder | null>(null);
  const [region, setRegion] = useState({
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const response = await apiService.getDeliveryOrders({ statut: 'en_cours' });
      if (response.success) {
        setOrders(response.data);
        
        // Ajuster la carte pour afficher toutes les livraisons
        if (response.data.length > 0) {
          const coordinates = response.data.flatMap(order => [
            {
              latitude: order.pharmacie_latitude,
              longitude: order.pharmacie_longitude
            },
            ...(order.latitude_livraison && order.longitude_livraison ? [{
              latitude: order.latitude_livraison,
              longitude: order.longitude_livraison
            }] : [])
          ]);

          if (coordinates.length > 0) {
            setTimeout(() => {
              mapRef.current?.fitToCoordinates(coordinates, {
                edgePadding: { top: 100, right: 50, bottom: 100, left: 50 },
                animated: true,
              });
            }, 500);
          }
        }
      } else {
        Alert.alert('Erreur', 'Impossible de charger les livraisons');
      }
    } catch (error) {
      console.error('Erreur chargement livraisons:', error);
      Alert.alert('Erreur', 'Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'en_cours': return '#F59E0B';
      case 'pret': return '#8B5CF6';
      default: return '#6B7280';
    }
  };

  const goToOrderDetails = (order: DeliveryOrder) => {
    router.push({
      pathname: '/delivery/[id]',
      params: {
        id: order.id,
        data: JSON.stringify({
          pharmacie: {
            latitude: order.pharmacie_latitude,
            longitude: order.pharmacie_longitude,
            nom: order.pharmacie_nom,
            adresse: order.pharmacie_adresse
          },
          client: {
            latitude: order.latitude_livraison || 0,
            longitude: order.longitude_livraison || 0,
            adresse: order.adresse_livraison,
            nom: `${order.client_prenom} ${order.client_nom}`,
            telephone: ''
          }
        })
      }
    });
  };

  const renderOrderMarker = (order: DeliveryOrder) => {
    const isSelected = selectedOrder?.id === order.id;
    
    return (
      <View key={order.id}>
        {/* Marqueur pharmacie */}
        <Marker
          coordinate={{
            latitude: order.pharmacie_latitude,
            longitude: order.pharmacie_longitude
          }}
          title={`Pharmacie: ${order.pharmacie_nom}`}
          description={`Commande: ${order.numero_commande}`}
          onPress={() => setSelectedOrder(isSelected ? null : order)}
        >
          <View style={[
            styles.marker,
            { backgroundColor: getStatusColor(order.statut) },
            isSelected && styles.markerSelected
          ]}>
            <Ionicons name="storefront" size={16} color="#fff" />
          </View>
        </Marker>

        {/* Marqueur livraison */}
        {order.latitude_livraison && order.longitude_livraison && (
          <Marker
            coordinate={{
              latitude: order.latitude_livraison,
              longitude: order.longitude_livraison
            }}
            title={`Livraison: ${order.client_prenom} ${order.client_nom}`}
            description={`${order.adresse_livraison}`}
            onPress={() => setSelectedOrder(isSelected ? null : order)}
          >
            <View style={[
              styles.marker,
              styles.deliveryMarker,
              { backgroundColor: '#10B981' },
              isSelected && styles.markerSelected
            ]}>
              <Ionicons name="location" size={16} color="#fff" />
            </View>
          </Marker>
        )}

        {/* Ligne entre pharmacie et livraison */}
        {order.latitude_livraison && order.longitude_livraison && (
          <Polyline
            coordinates={[
              {
                latitude: order.pharmacie_latitude,
                longitude: order.pharmacie_longitude
              },
              {
                latitude: order.latitude_livraison,
                longitude: order.longitude_livraison
              }
            ]}
            strokeColor={getStatusColor(order.statut)}
            strokeWidth={3}
            strokePattern={[5, 5]}
          />
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 10, color: Colors.textSecondary }}>Chargement de la carte...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <Text style={styles.headerTitle}>Carte des livraisons</Text>
        <Text style={styles.headerSubtitle}>{orders.length} livraison(s) en cours</Text>
      </LinearGradient>

      {/* Map */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={region}
          showsUserLocation={true}
          showsMyLocationButton={true}
          showsCompass={true}
          showsScale={true}
        >
          {orders.map(renderOrderMarker)}
        </MapView>

        {/* Legend */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#F59E0B' }]} />
            <Text style={styles.legendText}>Pharmacie</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#10B981' }]} />
            <Text style={styles.legendText}>Livraison</Text>
          </View>
        </View>
      </View>

      {/* Selected Order Info */}
      {selectedOrder && (
        <View style={styles.orderInfo}>
          <View style={styles.orderInfoHeader}>
            <Text style={styles.orderInfoTitle}>{selectedOrder.numero_commande}</Text>
            <TouchableOpacity onPress={() => setSelectedOrder(null)}>
              <Ionicons name="close" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.orderInfoContent}>
            <View style={styles.locationItem}>
              <Ionicons name="storefront-outline" size={16} color={Colors.primary} />
              <Text style={styles.locationText}>{selectedOrder.pharmacie_nom}</Text>
            </View>
            
            <View style={styles.locationItem}>
              <Ionicons name="location-outline" size={16} color="#10B981" />
              <Text style={styles.locationText}>{selectedOrder.adresse_livraison}</Text>
            </View>

            <Text style={styles.clientName}>
              {selectedOrder.client_prenom} {selectedOrder.client_nom}
            </Text>

            {selectedOrder.instructions_livraison && (
              <Text style={styles.instructions}>
                📝 {selectedOrder.instructions_livraison}
              </Text>
            )}
          </View>

          <TouchableOpacity
            style={styles.detailsBtn}
            onPress={() => goToOrderDetails(selectedOrder)}
          >
            <Text style={styles.detailsBtnText}>Voir les détails</Text>
            <Ionicons name="chevron-forward" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      )}

      {/* Empty State */}
      {orders.length === 0 && (
        <View style={styles.emptyState}>
          <Ionicons name="map-outline" size={64} color={Colors.textSecondary} />
          <Text style={styles.emptyTitle}>Aucune livraison en cours</Text>
          <Text style={styles.emptySubtitle}>
            Vos livraisons apparaîtront ici quand elles seront assignées
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  marker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  markerSelected: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  deliveryMarker: {
    borderColor: '#fff',
  },
  legend: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
    color: Colors.text,
    fontWeight: '500',
  },
  orderInfo: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  orderInfoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  orderInfoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  orderInfoContent: {
    padding: 16,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    fontSize: 14,
    color: Colors.text,
    marginLeft: 8,
    flex: 1,
  },
  clientName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 8,
    marginBottom: 4,
  },
  instructions: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 4,
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    padding: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    gap: 8,
  },
  detailsBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  emptyState: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
