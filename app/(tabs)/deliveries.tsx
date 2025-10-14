import { Colors, StatusColors } from '@/constants/colors';
import { Delivery } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    Alert,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

// Données simulées
const mockDeliveries: Delivery[] = [
  {
    id: '1',
    clientName: 'Marie Dubois',
    clientPhone: '+33 6 12 34 56 78',
    address: '15 Rue de la Paix, 75001 Paris',
    status: 'pending',
    createdAt: new Date('2024-01-15T10:30:00'),
    estimatedTime: '14:30',
    notes: 'Sonner 2 fois, client au 3ème étage',
    pharmacyName: 'Pharmacie Centrale',
    totalAmount: 45.50,
  },
  {
    id: '2',
    clientName: 'Jean Martin',
    clientPhone: '+33 6 98 76 54 32',
    address: '42 Avenue des Champs, 75008 Paris',
    status: 'inProgress',
    createdAt: new Date('2024-01-15T11:15:00'),
    estimatedTime: '15:15',
    notes: 'Livraison urgente, médicaments pour diabète',
    pharmacyName: 'Pharmacie du Marais',
    totalAmount: 32.80,
  },
  {
    id: '3',
    clientName: 'Sophie Laurent',
    clientPhone: '+33 6 55 44 33 22',
    address: '8 Boulevard Saint-Germain, 75005 Paris',
    status: 'completed',
    createdAt: new Date('2024-01-15T09:45:00'),
    estimatedTime: '16:00',
    notes: 'Livraison effectuée avec succès',
    pharmacyName: 'Pharmacie Saint-Michel',
    totalAmount: 67.20,
  },
  {
    id: '4',
    clientName: 'Pierre Moreau',
    clientPhone: '+33 6 77 88 99 00',
    address: '25 Rue de Rivoli, 75004 Paris',
    status: 'pending',
    createdAt: new Date('2024-01-15T12:00:00'),
    estimatedTime: '17:30',
    notes: 'Client préfère être appelé avant la livraison',
    pharmacyName: 'Pharmacie de l\'Hôtel de Ville',
    totalAmount: 28.90,
  },
  {
    id: '5',
    clientName: 'Claire Bernard',
    clientPhone: '+33 6 11 22 33 44',
    address: '67 Rue de la République, 75011 Paris',
    status: 'cancelled',
    createdAt: new Date('2024-01-15T08:20:00'),
    estimatedTime: '13:45',
    notes: 'Commande annulée par le client',
    pharmacyName: 'Pharmacie de la Bastille',
    totalAmount: 52.30,
  },
];

export default function DeliveriesScreen() {
  const [deliveries, setDeliveries] = useState<Delivery[]>(mockDeliveries);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'pending' | 'inProgress' | 'completed'>('all');
  const [refreshing, setRefreshing] = useState(false);

  const filters = [
    { key: 'all', label: 'Toutes', count: deliveries.length },
    { key: 'pending', label: 'En attente', count: deliveries.filter(d => d.status === 'pending').length },
    { key: 'inProgress', label: 'En cours', count: deliveries.filter(d => d.status === 'inProgress').length },
    { key: 'completed', label: 'Terminées', count: deliveries.filter(d => d.status === 'completed').length },
  ];

  const filteredDeliveries = deliveries.filter(delivery => {
    if (selectedFilter === 'all') return true;
    return delivery.status === selectedFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return StatusColors.pending;
      case 'inProgress':
        return StatusColors.inProgress;
      case 'completed':
        return StatusColors.completed;
      case 'cancelled':
        return Colors.error;
      default:
        return Colors.textSecondary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'En attente';
      case 'inProgress':
        return 'En cours';
      case 'completed':
        return 'Livré';
      case 'cancelled':
        return 'Annulé';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return 'time-outline';
      case 'inProgress':
        return 'car-outline';
      case 'completed':
        return 'checkmark-circle-outline';
      case 'cancelled':
        return 'close-circle-outline';
      default:
        return 'help-circle-outline';
    }
  };

  const handleAcceptDelivery = (deliveryId: string) => {
    Alert.alert(
      'Accepter la livraison',
      'Êtes-vous sûr de vouloir accepter cette livraison ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Accepter',
          onPress: () => {
            setDeliveries(prev => prev.map(delivery =>
              delivery.id === deliveryId
                ? { ...delivery, status: 'inProgress' as const }
                : delivery
            ));
          },
        },
      ]
    );
  };

  const handleCompleteDelivery = (deliveryId: string) => {
    Alert.alert(
      'Marquer comme livré',
      'Confirmez-vous que cette livraison a été effectuée ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: () => {
            setDeliveries(prev => prev.map(delivery =>
              delivery.id === deliveryId
                ? { ...delivery, status: 'completed' as const }
                : delivery
            ));
          },
        },
      ]
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simulation d'un rafraîchissement
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <LinearGradient
      colors={[Colors.background, Colors.secondary]}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mes livraisons</Text>
        <Text style={styles.subtitle}>{deliveries.length} livraisons au total</Text>
      </View>

      {/* Filtres */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContent}
      >
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.key}
            style={[
              styles.filterButton,
              {
                backgroundColor: selectedFilter === filter.key ? Colors.primary : Colors.white,
              },
            ]}
            onPress={() => setSelectedFilter(filter.key as any)}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color: selectedFilter === filter.key ? Colors.white : Colors.text,
                },
              ]}
            >
              {filter.label}
            </Text>
            <View
              style={[
                styles.filterBadge,
                {
                  backgroundColor: selectedFilter === filter.key ? Colors.white : Colors.primary,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterBadgeText,
                  {
                    color: selectedFilter === filter.key ? Colors.primary : Colors.white,
                  },
                ]}
              >
                {filter.count}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Liste des livraisons */}
      <ScrollView
        style={styles.deliveriesList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredDeliveries.map((delivery) => (
          <View key={delivery.id} style={styles.deliveryCard}>
            <View style={styles.deliveryHeader}>
              <View style={styles.clientInfo}>
                <Text style={styles.clientName}>{delivery.clientName}</Text>
                <Text style={styles.clientPhone}>{delivery.clientPhone}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(delivery.status) }]}>
                <Ionicons
                  name={getStatusIcon(delivery.status)}
                  size={12}
                  color={Colors.white}
                  style={styles.statusIcon}
                />
                <Text style={styles.statusText}>{getStatusText(delivery.status)}</Text>
              </View>
            </View>

            <View style={styles.deliveryDetails}>
              <View style={styles.detailRow}>
                <Ionicons name="location-outline" size={16} color={Colors.textSecondary} />
                <Text style={styles.detailText}>{delivery.address}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Ionicons name="storefront-outline" size={16} color={Colors.textSecondary} />
                <Text style={styles.detailText}>{delivery.pharmacyName}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Ionicons name="time-outline" size={16} color={Colors.textSecondary} />
                <Text style={styles.detailText}>
                  Créée le {formatDate(delivery.createdAt)}
                </Text>
              </View>

              {delivery.notes && (
                <View style={styles.detailRow}>
                  <Ionicons name="document-text-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{delivery.notes}</Text>
                </View>
              )}
            </View>

            <View style={styles.deliveryFooter}>
              <View style={styles.amountContainer}>
                <Text style={styles.amountLabel}>Montant</Text>
                <Text style={styles.amountText}>{delivery.totalAmount}€</Text>
              </View>
              
              <View style={styles.actionButtons}>
                {delivery.status === 'pending' && (
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: Colors.primary }]}
                    onPress={() => handleAcceptDelivery(delivery.id)}
                  >
                    <Text style={styles.actionButtonText}>Accepter</Text>
                  </TouchableOpacity>
                )}
                
                {delivery.status === 'inProgress' && (
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: StatusColors.completed }]}
                    onPress={() => handleCompleteDelivery(delivery.id)}
                  >
                    <Text style={styles.actionButtonText}>Marquer livré</Text>
                  </TouchableOpacity>
                )}
                
                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: Colors.textSecondary }]}
                >
                  <Text style={styles.actionButtonText}>Détails</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {filteredDeliveries.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="cube-outline" size={64} color={Colors.textSecondary} />
            <Text style={styles.emptyStateTitle}>Aucune livraison</Text>
            <Text style={styles.emptyStateText}>
              {selectedFilter === 'all'
                ? 'Vous n\'avez aucune livraison pour le moment'
                : `Aucune livraison ${filters.find(f => f.key === selectedFilter)?.label.toLowerCase()}`
              }
            </Text>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  filtersContainer: {
    marginBottom: 20,
  },
  filtersContent: {
    paddingHorizontal: 20,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  filterBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  filterBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  deliveriesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  deliveryCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  deliveryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  clientPhone: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusIcon: {
    marginRight: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  deliveryDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 8,
    flex: 1,
    lineHeight: 20,
  },
  deliveryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amountContainer: {
    alignItems: 'flex-start',
  },
  amountLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginLeft: 8,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
