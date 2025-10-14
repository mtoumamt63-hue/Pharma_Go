import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { apiService } from '../../services/api';

type DeliveryStats = {
  total_livraisons: number;
  livraisons_terminees: number;
  livraisons_en_cours: number;
  livraisons_aujourd_hui: number;
  temps_moyen_livraison: number;
};

export default function DeliveryHomeScreen() {
  const [stats, setStats] = useState<DeliveryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Charger le profil du livreur
      const profileResponse = await apiService.getDeliveryProfile();
      if (profileResponse.success) {
        setProfile(profileResponse.data);
      }

      // Charger les statistiques
      const statsResponse = await apiService.getDeliveryStatistics();
      if (statsResponse.success) {
        setStats(statsResponse.data);
      }
    } catch (error) {
      console.error('Erreur chargement dashboard:', error);
      Alert.alert('Erreur', 'Impossible de charger les données du tableau de bord');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'disponible': return '#10B981';
      case 'occupe': return '#F59E0B';
      case 'indisponible': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getStatusText = (statut: string) => {
    switch (statut) {
      case 'disponible': return 'Disponible';
      case 'occupe': return 'Occupé';
      case 'indisponible': return 'Indisponible';
      default: return 'Inconnu';
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 10, color: Colors.textSecondary }}>Chargement du tableau de bord...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Livreur PharmaGo</Text>
          <TouchableOpacity style={styles.notifBtn} onPress={() => router.push('/(tabs-delivery)/orders')}>
            <Ionicons name="notifications-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerSubtitle}>Gérez vos livraisons</Text>

        {/* Profil info */}
        {profile && (
          <View style={styles.profileInfo}>
            <View style={styles.profileLeft}>
              <Text style={styles.profileName}>{profile.prenom} {profile.nom}</Text>
              <Text style={styles.profileZone}>{profile.zone_livraison || 'Zone non définie'}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(profile.statut) }]}>
              <Text style={styles.statusText}>{getStatusText(profile.statut)}</Text>
            </View>
          </View>
        )}
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.statToday]}>
            <Ionicons name="today-outline" size={24} color="#10B981" />
            <Text style={styles.statValue}>{stats?.livraisons_aujourd_hui || 0}</Text>
            <Text style={styles.statLabel}>Aujourd&apos;hui</Text>
          </View>
          
          <View style={[styles.statCard, styles.statInProgress]}>
            <Ionicons name="bicycle-outline" size={24} color="#F59E0B" />
            <Text style={styles.statValue}>{stats?.livraisons_en_cours || 0}</Text>
            <Text style={styles.statLabel}>En cours</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.statCompleted]}>
            <Ionicons name="checkmark-circle-outline" size={24} color="#3B82F6" />
            <Text style={styles.statValue}>{stats?.livraisons_terminees || 0}</Text>
            <Text style={styles.statLabel}>Terminées</Text>
          </View>
          
          <View style={[styles.statCard, styles.statTime]}>
            <Ionicons name="time-outline" size={24} color="#8B5CF6" />
            <Text style={styles.statValue}>{Math.round(stats?.temps_moyen_livraison || 0)}</Text>
            <Text style={styles.statLabel}>Min moy.</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <Text style={styles.actionsTitle}>Actions rapides</Text>
        
        <View style={styles.actionsGrid}>
          <TouchableOpacity 
            style={[styles.actionCard, styles.actionPrimary]} 
            onPress={() => router.push('/(tabs-delivery)/orders')}
          >
            <Ionicons name="bicycle" size={32} color="#fff" />
            <Text style={styles.actionTitle}>Mes livraisons</Text>
            <Text style={styles.actionSubtitle}>Voir et gérer</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionCard, styles.actionSecondary]} 
            onPress={() => router.push('/(tabs-delivery)/map')}
          >
            <Ionicons name="map" size={32} color="#fff" />
            <Text style={styles.actionTitle}>Navigation</Text>
            <Text style={styles.actionSubtitle}>Itinéraires</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionsGrid}>
          <TouchableOpacity 
            style={[styles.actionCard, styles.actionSuccess]} 
            onPress={() => {
              if (profile?.statut === 'disponible') {
                Alert.alert('Statut', 'Vous êtes déjà disponible');
              } else {
                Alert.alert('Changer statut', 'Voulez-vous passer en disponible ?', [
                  { text: 'Annuler', style: 'cancel' },
                  { text: 'Confirmer', onPress: async () => {
                    try {
                      const response = await apiService.updateDeliveryProfile({ statut: 'disponible' });
                      if (response.success) {
                        loadDashboardData();
                      }
                    } catch (error) {
                      Alert.alert('Erreur', 'Impossible de changer le statut');
                    }
                  }}
                ]);
              }
            }}
          >
            <Ionicons name="radio-button-on" size={32} color="#fff" />
            <Text style={styles.actionTitle}>Disponible</Text>
            <Text style={styles.actionSubtitle}>Accepter livraisons</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionCard, styles.actionWarning]} 
            onPress={() => {
              Alert.alert('Changer statut', 'Voulez-vous passer en indisponible ?', [
                { text: 'Annuler', style: 'cancel' },
                { text: 'Confirmer', onPress: async () => {
                  try {
                    const response = await apiService.updateDeliveryProfile({ statut: 'indisponible' });
                    if (response.success) {
                      loadDashboardData();
                    }
                  } catch (error) {
                    Alert.alert('Erreur', 'Impossible de changer le statut');
                  }
                }}
              ]);
            }}
          >
            <Ionicons name="radio-button-off" size={32} color="#fff" />
            <Text style={styles.actionTitle}>Indisponible</Text>
            <Text style={styles.actionSubtitle}>Pause livraisons</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.activityContainer}>
        <Text style={styles.activityTitle}>Activité récente</Text>
        <View style={styles.activityCard}>
          <Ionicons name="information-circle-outline" size={20} color={Colors.textSecondary} />
          <Text style={styles.activityText}>
            {stats?.total_livraisons || 0} livraisons effectuées au total
          </Text>
        </View>
        {stats?.livraisons_en_cours > 0 && (
          <View style={styles.activityCard}>
            <Ionicons name="warning-outline" size={20} color="#F59E0B" />
            <Text style={styles.activityText}>
              {stats.livraisons_en_cours} livraison(s) en cours
            </Text>
          </View>
        )}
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
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 16,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 12,
    borderRadius: 12,
  },
  profileLeft: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  profileZone: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  statsContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  statToday: { borderTopWidth: 3, borderTopColor: '#10B981' },
  statInProgress: { borderTopWidth: 3, borderTopColor: '#F59E0B' },
  statCompleted: { borderTopWidth: 3, borderTopColor: '#3B82F6' },
  statTime: { borderTopWidth: 3, borderTopColor: '#8B5CF6' },
  actionsContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  actionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  actionCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginTop: 8,
    textAlign: 'center',
  },
  actionSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
    textAlign: 'center',
  },
  actionPrimary: { backgroundColor: Colors.primary },
  actionSecondary: { backgroundColor: '#10B981' },
  actionSuccess: { backgroundColor: '#059669' },
  actionWarning: { backgroundColor: '#DC2626' },
  activityContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 100,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  activityText: {
    fontSize: 14,
    color: Colors.text,
    marginLeft: 12,
    flex: 1,
  },
});
