import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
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

interface DeliveryNotification {
  id: string;
  prescriptionId: string;
  clientName: string;
  clientPhone: string;
  clientAddress: string;
  pharmacyName: string;
  pharmacyAddress: string;
  status: 'new' | 'accepted' | 'picked_up' | 'delivered';
  timestamp: string;
  estimatedDeliveryTime: string;
  medications: string[];
  totalAmount: number;
}

const mockNotifications: DeliveryNotification[] = [
  {
    id: '1',
    prescriptionId: 'pres_001',
    clientName: 'Marie Dubois',
    clientPhone: '+33 6 12 34 56 78',
    clientAddress: '15 Rue de la Paix, 75001 Paris',
    pharmacyName: 'Pharmacie Centrale',
    pharmacyAddress: '8 Avenue des Champs, 75008 Paris',
    status: 'new',
    timestamp: 'Il y a 2 minutes',
    estimatedDeliveryTime: '15-20 minutes',
    medications: ['Doliprane 1000mg', 'Vitamine D3'],
    totalAmount: 12.50,
  },
  {
    id: '2',
    prescriptionId: 'pres_002',
    clientName: 'Jean Martin',
    clientPhone: '+33 6 87 65 43 21',
    clientAddress: '42 Boulevard Saint-Germain, 75005 Paris',
    pharmacyName: 'Pharmacie du Marais',
    pharmacyAddress: '12 Rue de Rivoli, 75004 Paris',
    status: 'accepted',
    timestamp: 'Il y a 10 minutes',
    estimatedDeliveryTime: '10-15 minutes',
    medications: ['Amoxicilline 1g', 'Paracétamol 500mg'],
    totalAmount: 18.75,
  },
  {
    id: '3',
    prescriptionId: 'pres_003',
    clientName: 'Sophie Leroy',
    clientPhone: '+33 6 98 76 54 32',
    clientAddress: '28 Rue de la République, 69002 Lyon',
    pharmacyName: 'Pharmacie Lyon Centre',
    pharmacyAddress: '5 Place Bellecour, 69002 Lyon',
    status: 'picked_up',
    timestamp: 'Il y a 25 minutes',
    estimatedDeliveryTime: '5-10 minutes',
    medications: ['Ibuprofène 400mg', 'Oméprazole 20mg'],
    totalAmount: 22.30,
  },
];

export default function DeliveryNotifications() {
  const [notifications, setNotifications] = useState<DeliveryNotification[]>(mockNotifications);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulation du refresh
    setTimeout(() => {
      setNotifications([...mockNotifications]);
      setRefreshing(false);
    }, 1000);
  };

  const updateNotificationStatus = (id: string, status: DeliveryNotification['status']) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, status } : notification
      )
    );
  };

  const acceptDelivery = (notification: DeliveryNotification) => {
    Alert.alert(
      'Accepter la livraison',
      `Voulez-vous accepter la livraison pour ${notification.clientName} ?`,
      [
        { text: 'Refuser', style: 'cancel' },
        {
          text: 'Accepter',
          onPress: () => {
            updateNotificationStatus(notification.id, 'accepted');
            Alert.alert(
              'Livraison acceptée !',
              'Rendez-vous à la pharmacie pour récupérer les médicaments.',
              [{ text: 'OK' }]
            );
          },
        },
      ]
    );
  };

  const confirmPickup = (notification: DeliveryNotification) => {
    Alert.alert(
      'Confirmer la récupération',
      'Avez-vous récupéré les médicaments à la pharmacie ?',
      [
        { text: 'Non', style: 'cancel' },
        {
          text: 'Oui',
          onPress: () => {
            updateNotificationStatus(notification.id, 'picked_up');
            Alert.alert(
              'Médicaments récupérés !',
              'Direction chez le client pour la livraison.',
              [{ text: 'OK' }]
            );
          },
        },
      ]
    );
  };

  const confirmDelivery = (notification: DeliveryNotification) => {
    Alert.alert(
      'Confirmer la livraison',
      'La livraison a-t-elle été effectuée avec succès ?',
      [
        { text: 'Non', style: 'cancel' },
        {
          text: 'Oui',
          onPress: () => {
            updateNotificationStatus(notification.id, 'delivered');
            Alert.alert(
              'Livraison terminée !',
              'Merci pour votre service.',
              [{ text: 'OK' }]
            );
          },
        },
      ]
    );
  };

  const getStatusColor = (status: DeliveryNotification['status']) => {
    switch (status) {
      case 'new': return Colors.warning;
      case 'accepted': return Colors.primary;
      case 'picked_up': return Colors.info;
      case 'delivered': return Colors.success;
      default: return Colors.textSecondary;
    }
  };

  const getStatusText = (status: DeliveryNotification['status']) => {
    switch (status) {
      case 'new': return 'Nouvelle commande';
      case 'accepted': return 'Acceptée';
      case 'picked_up': return 'Récupérée';
      case 'delivered': return 'Livrée';
      default: return 'Inconnu';
    }
  };

  const getActionButton = (notification: DeliveryNotification) => {
    switch (notification.status) {
      case 'new':
        return (
          <TouchableOpacity
            style={styles.acceptButton}
            onPress={() => acceptDelivery(notification)}
          >
            <Ionicons name="checkmark" size={20} color={Colors.white} />
            <Text style={styles.acceptButtonText}>Accepter</Text>
          </TouchableOpacity>
        );
      case 'accepted':
        return (
          <TouchableOpacity
            style={styles.pickupButton}
            onPress={() => confirmPickup(notification)}
          >
            <Ionicons name="bag" size={20} color={Colors.white} />
            <Text style={styles.pickupButtonText}>Récupérer</Text>
          </TouchableOpacity>
        );
      case 'picked_up':
        return (
          <TouchableOpacity
            style={styles.deliverButton}
            onPress={() => confirmDelivery(notification)}
          >
            <Ionicons name="home" size={20} color={Colors.white} />
            <Text style={styles.deliverButtonText}>Livrer</Text>
          </TouchableOpacity>
        );
      case 'delivered':
        return (
          <View style={styles.deliveredIndicator}>
            <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
            <Text style={styles.deliveredText}>Livrée</Text>
          </View>
        );
      default:
        return null;
    }
  };

  const renderNotificationCard = (notification: DeliveryNotification) => (
    <View key={notification.id} style={styles.notificationCard}>
      <View style={styles.cardHeader}>
        <View style={styles.clientInfo}>
          <Text style={styles.clientName}>{notification.clientName}</Text>
          <Text style={styles.clientPhone}>{notification.clientPhone}</Text>
          <Text style={styles.timestamp}>{notification.timestamp}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(notification.status) }]}>
          <Text style={styles.statusText}>{getStatusText(notification.status)}</Text>
        </View>
      </View>

      <View style={styles.routeInfo}>
        <View style={styles.routeItem}>
          <View style={styles.routeIcon}>
            <Ionicons name="storefront" size={16} color={Colors.primary} />
          </View>
          <View style={styles.routeContent}>
            <Text style={styles.routeTitle}>Pharmacie</Text>
            <Text style={styles.routeAddress}>{notification.pharmacyName}</Text>
            <Text style={styles.routeAddress}>{notification.pharmacyAddress}</Text>
          </View>
        </View>

        <View style={styles.routeArrow}>
          <Ionicons name="arrow-down" size={20} color={Colors.textSecondary} />
        </View>

        <View style={styles.routeItem}>
          <View style={styles.routeIcon}>
            <Ionicons name="home" size={16} color={Colors.success} />
          </View>
          <View style={styles.routeContent}>
            <Text style={styles.routeTitle}>Client</Text>
            <Text style={styles.routeAddress}>{notification.clientName}</Text>
            <Text style={styles.routeAddress}>{notification.clientAddress}</Text>
          </View>
        </View>
      </View>

      <View style={styles.medicationsContainer}>
        <Text style={styles.medicationsTitle}>Médicaments :</Text>
        {notification.medications.map((medication, index) => (
          <Text key={index} style={styles.medicationItem}>
            • {medication}
          </Text>
        ))}
      </View>

      <View style={styles.deliveryInfo}>
        <View style={styles.deliveryInfoItem}>
          <Ionicons name="time" size={16} color={Colors.textSecondary} />
          <Text style={styles.deliveryInfoText}>{notification.estimatedDeliveryTime}</Text>
        </View>
        <View style={styles.deliveryInfoItem}>
          <Ionicons name="card" size={16} color={Colors.textSecondary} />
          <Text style={styles.deliveryInfoText}>{notification.totalAmount.toFixed(2)} €</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        {getActionButton(notification)}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications de livraison</Text>
        <Text style={styles.headerSubtitle}>
          {notifications.filter(n => n.status === 'new').length} nouvelles commandes
        </Text>
      </View>

      {/* Notifications List */}
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {notifications.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="notifications-outline" size={80} color={Colors.textSecondary} />
            <Text style={styles.emptyTitle}>Aucune notification</Text>
            <Text style={styles.emptySubtitle}>
              Vous recevrez des notifications automatiques lorsque des commandes seront prêtes
            </Text>
          </View>
        ) : (
          notifications.map(renderNotificationCard)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  notificationCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeader: {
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
    marginBottom: 4,
  },
  timestamp: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  routeInfo: {
    marginBottom: 16,
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  routeIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  routeContent: {
    flex: 1,
  },
  routeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  routeAddress: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  routeArrow: {
    alignItems: 'center',
    marginVertical: 4,
  },
  medicationsContainer: {
    marginBottom: 16,
  },
  medicationsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  medicationItem: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  deliveryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  deliveryInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  deliveryInfoText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  actionsContainer: {
    marginTop: 8,
  },
  acceptButton: {
    backgroundColor: Colors.success,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  acceptButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  pickupButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  pickupButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  deliverButton: {
    backgroundColor: Colors.info,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: Colors.info,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  deliverButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  deliveredIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  deliveredText: {
    fontSize: 16,
    color: Colors.success,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
