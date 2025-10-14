import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface Prescription {
  id: string;
  clientName: string;
  clientPhone: string;
  photoUri: string;
  status: 'pending' | 'processing' | 'ready' | 'delivered';
  timestamp: string;
  medications: string[];
}

const mockPrescriptions: Prescription[] = [
  {
    id: '1',
    clientName: 'Marie Dubois',
    clientPhone: '+33 6 12 34 56 78',
    photoUri: 'https://via.placeholder.com/300x400/00796B/FFFFFF?text=Ordonnance+1',
    status: 'pending',
    timestamp: 'Il y a 5 minutes',
    medications: ['Doliprane 1000mg', 'Vitamine D3'],
  },
  {
    id: '2',
    clientName: 'Jean Martin',
    clientPhone: '+33 6 87 65 43 21',
    photoUri: 'https://via.placeholder.com/300x400/4CAF50/FFFFFF?text=Ordonnance+2',
    status: 'processing',
    timestamp: 'Il y a 15 minutes',
    medications: ['Amoxicilline 1g', 'Paracétamol 500mg'],
  },
  {
    id: '3',
    clientName: 'Sophie Leroy',
    clientPhone: '+33 6 98 76 54 32',
    photoUri: 'https://via.placeholder.com/300x400/FF9800/FFFFFF?text=Ordonnance+3',
    status: 'ready',
    timestamp: 'Il y a 30 minutes',
    medications: ['Ibuprofène 400mg', 'Oméprazole 20mg'],
  },
];

export default function PharmacyPrescriptions() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulation du refresh
    setTimeout(() => {
      setPrescriptions([...mockPrescriptions]);
      setRefreshing(false);
    }, 1000);
  };

  const updatePrescriptionStatus = (id: string, status: Prescription['status']) => {
    setPrescriptions(prev => 
      prev.map(prescription => 
        prescription.id === id ? { ...prescription, status } : prescription
      )
    );
  };

  const processPrescription = (prescription: Prescription) => {
    Alert.alert(
      'Traiter l&apos;ordonnance',
      `Confirmer le traitement de l&apos;ordonnance de ${prescription.clientName} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Traiter',
          onPress: () => {
            updatePrescriptionStatus(prescription.id, 'processing');
            // Simulation du traitement
            setTimeout(() => {
              updatePrescriptionStatus(prescription.id, 'ready');
              // Notifier le livreur automatiquement
              notifyDeliveryDriver(prescription);
            }, 3000);
          },
        },
      ]
    );
  };

  const notifyDeliveryDriver = (prescription: Prescription) => {
    Alert.alert(
      'Livreur notifié !',
      `Le livreur a été automatiquement notifié pour la livraison de l'ordonnance de ${prescription.clientName}.`,
      [{ text: 'OK' }]
    );
  };

  const getStatusColor = (status: Prescription['status']) => {
    switch (status) {
      case 'pending': return Colors.warning;
      case 'processing': return Colors.primary;
      case 'ready': return Colors.success;
      case 'delivered': return Colors.textSecondary;
      default: return Colors.textSecondary;
    }
  };

  const getStatusText = (status: Prescription['status']) => {
    switch (status) {
      case 'pending': return 'En attente';
      case 'processing': return 'En préparation';
      case 'ready': return 'Prête';
      case 'delivered': return 'Livrée';
      default: return 'Inconnu';
    }
  };

  const renderPrescriptionCard = (prescription: Prescription) => (
    <View key={prescription.id} style={styles.prescriptionCard}>
      <View style={styles.cardHeader}>
        <View style={styles.clientInfo}>
          <Text style={styles.clientName}>{prescription.clientName}</Text>
          <Text style={styles.clientPhone}>{prescription.clientPhone}</Text>
          <Text style={styles.timestamp}>{prescription.timestamp}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(prescription.status) }]}>
          <Text style={styles.statusText}>{getStatusText(prescription.status)}</Text>
        </View>
      </View>

      <View style={styles.photoContainer}>
        <Image source={{ uri: prescription.photoUri }} style={styles.prescriptionPhoto} />
        <TouchableOpacity
          style={styles.viewPhotoButton}
          onPress={() => setSelectedPrescription(prescription)}
        >
          <Ionicons name="eye" size={20} color={Colors.white} />
          <Text style={styles.viewPhotoText}>Voir</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.medicationsContainer}>
        <Text style={styles.medicationsTitle}>Médicaments :</Text>
        {prescription.medications.map((medication, index) => (
          <Text key={index} style={styles.medicationItem}>
            • {medication}
          </Text>
        ))}
      </View>

      <View style={styles.actionsContainer}>
        {prescription.status === 'pending' && (
          <TouchableOpacity
            style={styles.processButton}
            onPress={() => processPrescription(prescription)}
          >
            <Ionicons name="medical" size={20} color={Colors.white} />
            <Text style={styles.processButtonText}>Traiter l&apos;ordonnance</Text>
          </TouchableOpacity>
        )}
        
        {prescription.status === 'processing' && (
          <View style={styles.processingIndicator}>
            <Ionicons name="time" size={20} color={Colors.primary} />
            <Text style={styles.processingText}>Préparation en cours...</Text>
          </View>
        )}
        
        {prescription.status === 'ready' && (
          <View style={styles.readyIndicator}>
            <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
            <Text style={styles.readyText}>Prête pour la livraison</Text>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ordonnances reçues</Text>
        <Text style={styles.headerSubtitle}>
          {prescriptions.filter(p => p.status === 'pending').length} en attente
        </Text>
      </View>

      {/* Prescriptions List */}
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {prescriptions.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="document-text-outline" size={80} color={Colors.textSecondary} />
            <Text style={styles.emptyTitle}>Aucune ordonnance</Text>
            <Text style={styles.emptySubtitle}>
              Les ordonnances envoyées par les clients apparaîtront ici
            </Text>
          </View>
        ) : (
          prescriptions.map(renderPrescriptionCard)
        )}
      </ScrollView>

      {/* Photo Modal */}
      {selectedPrescription && (
        <View style={styles.photoModal}>
          <View style={styles.photoModalContent}>
            <View style={styles.photoModalHeader}>
              <Text style={styles.photoModalTitle}>
                Ordonnance - {selectedPrescription.clientName}
              </Text>
              <TouchableOpacity onPress={() => setSelectedPrescription(null)}>
                <Ionicons name="close" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>
            <Image 
              source={{ uri: selectedPrescription.photoUri }} 
              style={styles.photoModalImage} 
            />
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
  prescriptionCard: {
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
  photoContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  prescriptionPhoto: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    backgroundColor: Colors.background,
  },
  viewPhotoButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Colors.primary + '80',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewPhotoText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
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
  actionsContainer: {
    marginTop: 8,
  },
  processButton: {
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
  processButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  processingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  processingText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '500',
  },
  readyIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  readyText: {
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
  photoModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoModalContent: {
    width: '90%',
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
  },
  photoModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  photoModalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  photoModalImage: {
    width: '100%',
    height: 400,
  },
});
