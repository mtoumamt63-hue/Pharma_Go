import { Colors, StatusColors } from '@/constants/colors';
import { Delivery } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface ExtDelivery extends Delivery {
  pharmacyLocation?: { latitude: number; longitude: number };
  clientLocation?: { latitude: number; longitude: number };
}

export default function DeliveryDetailsScreen() {
  const params = useLocalSearchParams<{ id: string; data?: string }>();
  const [accepted, setAccepted] = useState(false);

  const delivery: ExtDelivery | null = useMemo(() => {
    try {
      if (params.data) return JSON.parse(params.data as string);
      return null;
    } catch {
      return null;
    }
  }, [params.data]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return StatusColors.pending;
      case 'inProgress':
        return StatusColors.inProgress;
      case 'completed':
        return StatusColors.completed;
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
      default:
        return status;
    }
  };

  if (!delivery) {
    return (
      <View style={styles.container}> 
        <View style={styles.header}> 
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Détails de la commande</Text>
          <View style={{ width: 44 }} />
        </View>
        <View style={styles.emptyState}>
          <Ionicons name="alert-circle-outline" size={64} color={Colors.textSecondary} />
          <Text style={styles.emptyTitle}>Aucune donnée</Text>
          <Text style={styles.emptyText}>Impossible de charger les détails.</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Détails de la commande</Text>
        <View style={{ width: 44 }} />
      </View>

      {!accepted ? (
        <ScrollView contentContainerStyle={styles.content}>
          {/* Status */}
          <View style={[styles.statusChip, { backgroundColor: getStatusColor(delivery.status) }]}>
            <Ionicons name="information-circle-outline" color={Colors.white} size={14} />
            <Text style={styles.statusChipText}>{getStatusText(delivery.status)}</Text>
          </View>

          {/* Summary card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Résumé</Text>
            <View style={styles.row}> 
              <Ionicons name="person-circle-outline" size={18} color={Colors.textSecondary} />
              <Text style={styles.rowText}>{delivery.clientName} — {delivery.clientPhone}</Text>
            </View>
            <View style={styles.row}> 
              <Ionicons name="storefront-outline" size={18} color={Colors.textSecondary} />
              <Text style={styles.rowText}>{delivery.pharmacyName}</Text>
            </View>
            <View style={styles.row}> 
              <Ionicons name="location-outline" size={18} color={Colors.textSecondary} />
              <Text style={styles.rowText}>{delivery.address}</Text>
            </View>
            {delivery.estimatedTime && (
              <View style={styles.row}> 
                <Ionicons name="time-outline" size={18} color={Colors.textSecondary} />
                <Text style={styles.rowText}>Heure prévue: {delivery.estimatedTime}</Text>
              </View>
            )}
            {delivery.notes && (
              <View style={styles.noteBox}>
                <Ionicons name="document-text-outline" size={18} color={Colors.textSecondary} />
                <Text style={styles.noteText}>{delivery.notes}</Text>
              </View>
            )}

            <View style={styles.amountRow}>
              <Text style={styles.amountLabel}>Montant</Text>
              <Text style={styles.amount}>{delivery.totalAmount}€</Text>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.primaryBtn, { backgroundColor: Colors.primary }]}
              onPress={() => setAccepted(true)}
            >
              <Text style={styles.primaryBtnText}>Accepter et voir la carte</Text>
            </TouchableOpacity>
          </View>

          {/* Useful shortcuts */}
          <View style={styles.shortcuts}>
            <TouchableOpacity style={styles.shortcutBtn} onPress={() => Linking.openURL(`tel:${delivery.clientPhone}`)}>
              <Ionicons name="call-outline" size={18} color={Colors.primary} />
              <Text style={styles.shortcutText}>Appeler le client</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shortcutBtn}>
              <Ionicons name="chatbubble-ellipses-outline" size={18} color={Colors.primary} />
              <Text style={styles.shortcutText}>Envoyer un message</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        // Map-like view (placeholder) with origin/destination and guidance
        <View style={styles.mapContainer}>
          <View style={styles.mapHeader}>
            <Text style={styles.mapTitle}>Itinéraire</Text>
            <Text style={styles.mapSubtitle}>{delivery.pharmacyName} → {delivery.clientName}</Text>
          </View>

          <View style={styles.mapPlaceholder}>
            <View style={styles.pointRow}>
              <View style={[styles.pointDot, { backgroundColor: '#2E7D32' }]} />
              <View style={styles.pointInfo}>
                <Text style={styles.pointTitle}>Départ — Pharmacie</Text>
                <Text style={styles.pointText}>{delivery.pharmacyName}</Text>
              </View>
            </View>
            <View style={styles.connector} />
            <View style={styles.pointRow}>
              <View style={[styles.pointDot, { backgroundColor: '#D32F2F' }]} />
              <View style={styles.pointInfo}>
                <Text style={styles.pointTitle}>Arrivée — Client</Text>
                <Text style={styles.pointText}>{delivery.address}</Text>
              </View>
            </View>

            <View style={styles.routeInfo}>
              <Ionicons name="navigate-outline" size={18} color={Colors.textSecondary} />
              <Text style={styles.routeText}>Guidage en temps réel disponible dans la version carte complète</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.primaryBtn, { backgroundColor: StatusColors.inProgress }]}
              onPress={() =>
                router.push({
                  pathname: '/(tabs)/map',
                  params: {
                    route: JSON.stringify({
                      pharmacyLocation: delivery.pharmacyLocation,
                      clientLocation: delivery.clientLocation,
                    }),
                  },
                })
              }
            >
              <Text style={styles.primaryBtnText}>Ouvrir la Carte</Text>
            </TouchableOpacity>
          </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 12,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  statusChip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  statusChipText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  rowText: {
    marginLeft: 8,
    color: Colors.textSecondary,
    fontSize: 14,
    flex: 1,
  },
  noteBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6FAFF',
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
  },
  noteText: {
    marginLeft: 8,
    color: Colors.textSecondary,
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  amountLabel: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  amount: {
    color: Colors.primary,
    fontWeight: '800',
    fontSize: 18,
  },
  actions: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  primaryBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: Colors.white,
    fontWeight: '700',
  },
  shortcuts: {
    marginTop: 8,
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  shortcutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  shortcutText: {
    marginLeft: 8,
    color: Colors.primary,
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  emptyText: {
    marginTop: 4,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  // Map view styles
  mapContainer: {
    flex: 1,
  },
  mapHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  mapTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  mapSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  mapPlaceholder: {
    backgroundColor: Colors.white,
    margin: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pointDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 10,
  },
  pointInfo: {
    flex: 1,
    paddingVertical: 10,
    borderBottomColor: '#EEE',
    borderBottomWidth: 1,
  },
  pointTitle: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  pointText: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '600',
  },
  connector: {
    height: 24,
    marginLeft: 7,
    borderLeftColor: '#DDD',
    borderLeftWidth: 2,
  },
  routeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  routeText: {
    marginLeft: 8,
    color: Colors.textSecondary,
  },
});
