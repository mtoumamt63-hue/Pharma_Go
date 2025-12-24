import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { apiService } from '../../services/api';

type DeliveryOrder = {
  id: number;
  numero_commande: string;
  statut: string;
  montant_total: number;
  adresse_livraison: string;
  instructions_livraison?: string;
  latitude_livraison?: number;
  longitude_livraison?: number;
  date_commande: string;
  date_livraison?: string;
  pharmacie_id: number;
  pharmacie_nom: string;
  pharmacie_adresse: string;
  pharmacie_telephone: string;
  pharmacie_latitude: number;
  pharmacie_longitude: number;
  client_nom: string;
  client_prenom: string;
  client_telephone: string;
};

const { width } = Dimensions.get('window');

export default function DeliveryOrdersScreen() {
  const [orders, setOrders] = useState<DeliveryOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'en_cours' | 'livree'>('all');

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadOrders();
    startAnimations();
  }, []);

  const startAnimations = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Animation de pulsation pour les éléments actifs
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const loadOrders = async () => {
    setLoading(true);
    try {
      // Simulation de données pour mode démo (backend déconnecté)
      setTimeout(() => {
        setOrders([
          {
            id: 1,
            numero_commande: 'CMD-2024-001',
            statut: 'en_cours',
            montant_total: 45.50,
            adresse_livraison: '123 Rue de la Paix, 75001 Paris',
            instructions_livraison: 'Sonner à la porte principale',
            latitude_livraison: 48.8566,
            longitude_livraison: 2.3522,
            date_commande: '2024-01-15T10:30:00Z',
            pharmacie_id: 1,
            pharmacie_nom: 'Pharmacie Centrale',
            pharmacie_adresse: '456 Avenue des Champs, 75008 Paris',
            pharmacie_telephone: '01 23 45 67 89',
            pharmacie_latitude: 48.8566,
            pharmacie_longitude: 2.3522,
            client_nom: 'Dupont',
            client_prenom: 'Jean',
            client_telephone: '06 12 34 56 78'
          },
          {
            id: 2,
            numero_commande: 'CMD-2024-002',
            statut: 'pret',
            montant_total: 32.75,
            adresse_livraison: '789 Boulevard Saint-Germain, 75006 Paris',
            instructions_livraison: 'Livraison au bureau',
            latitude_livraison: 48.8566,
            longitude_livraison: 2.3522,
            date_commande: '2024-01-15T14:15:00Z',
            pharmacie_id: 1,
            pharmacie_nom: 'Pharmacie Centrale',
            pharmacie_adresse: '456 Avenue des Champs, 75008 Paris',
            pharmacie_telephone: '01 23 45 67 89',
            pharmacie_latitude: 48.8566,
            pharmacie_longitude: 2.3522,
            client_nom: 'Martin',
            client_prenom: 'Marie',
            client_telephone: '06 98 76 54 32'
          },
          {
            id: 3,
            numero_commande: 'CMD-2024-003',
            statut: 'livree',
            montant_total: 67.25,
            adresse_livraison: '321 Rue de Rivoli, 75004 Paris',
            instructions_livraison: 'Remettre au concierge',
            latitude_livraison: 48.8566,
            longitude_livraison: 2.3522,
            date_commande: '2024-01-14T16:45:00Z',
            date_livraison: '2024-01-14T18:30:00Z',
            pharmacie_id: 1,
            pharmacie_nom: 'Pharmacie Centrale',
            pharmacie_adresse: '456 Avenue des Champs, 75008 Paris',
            pharmacie_telephone: '01 23 45 67 89',
            pharmacie_latitude: 48.8566,
            pharmacie_longitude: 2.3522,
            client_nom: 'Bernard',
            client_prenom: 'Pierre',
            client_telephone: '06 55 44 33 22'
          }
        ]);
        setLoading(false);
      }, 1200);
      
    } catch (error) {
      console.error('Erreur chargement livraisons:', error);
      // En cas d'erreur, utiliser des données par défaut
      setOrders([]);
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    if (filter === 'en_cours') return order.statut === 'en_cours';
    if (filter === 'livree') return order.statut === 'livree';
    return true;
  });

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'en_attente': return '#6B7280';
      case 'confirmee': return '#3B82F6';
      case 'en_preparation': return '#F59E0B';
      case 'pret': return '#8B5CF6';
      case 'en_cours': return '#F59E0B';
      case 'livree': return '#03691b';
      case 'annulee': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getStatusText = (statut: string) => {
    switch (statut) {
      case 'en_attente': return 'En attente';
      case 'confirmee': return 'Confirmée';
      case 'en_preparation': return 'En préparation';
      case 'pret': return 'Prête';
      case 'en_cours': return 'En cours';
      case 'livree': return 'Livrée';
      case 'annulee': return 'Annulée';
      default: return statut;
    }
  };

  const updateOrderStatus = async (orderId: number, newStatus: string) => {
    try {
      const response = await apiService.updateDeliveryOrderStatus(orderId, newStatus);
      if (response.success) {
        Alert.alert('Succès', 'Statut mis à jour avec succès');
        loadOrders(); // Recharger les données
      } else {
        Alert.alert('Erreur', response.message || 'Impossible de mettre à jour le statut');
      }
    } catch (error) {
      console.error('Erreur mise à jour statut:', error);
      Alert.alert('Erreur', 'Erreur de connexion au serveur');
    }
  };

  const confirmDelivery = (order: DeliveryOrder) => {
    Alert.alert(
      'Confirmer la livraison',
      `Voulez-vous confirmer la livraison de la commande ${order.numero_commande} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: () => updateOrderStatus(order.id, 'livree')
        }
      ]
    );
  };

  const startDelivery = (order: DeliveryOrder) => {
    Alert.alert(
      'Commencer la livraison',
      `Voulez-vous commencer la livraison de la commande ${order.numero_commande} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Commencer',
          onPress: () => updateOrderStatus(order.id, 'en_cours')
        }
      ]
    );
  };

  const goToMap = (order: DeliveryOrder) => {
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
            telephone: order.client_telephone
          }
        })
      }
    });
  };

  const renderOrder = ({ item, index }: { item: DeliveryOrder; index: number }) => (
    <Animated.View 
      style={[
        styles.orderCard,
        {
          opacity: fadeAnim,
          transform: [
            { translateY: slideAnim },
            { scale: item.statut === 'en_cours' ? pulseAnim : 1 }
          ]
        }
      ]}
    >
      <LinearGradient 
        colors={item.statut === 'en_cours' ? ['#FEF3C7', '#FDE68A'] : ['#fff', '#fff']} 
        style={styles.orderGradient}
      >
        <View style={styles.orderHeader}>
          <View style={styles.orderInfo}>
            <View style={styles.orderNumberContainer}>
              <Ionicons name="receipt-outline" size={18} color={Colors.primary} />
              <Text style={styles.orderNumber}>{item.numero_commande}</Text>
            </View>
            <Text style={styles.orderDate}>
              {new Date(item.date_commande).toLocaleDateString('fr-FR')} • {new Date(item.date_commande).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.statut) }]}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>{getStatusText(item.statut)}</Text>
          </View>
        </View>

        <View style={styles.orderContent}>
          {/* Route Information */}
          <View style={styles.routeContainer}>
            <View style={styles.routeItem}>
              <View style={styles.routeIcon}>
                <Ionicons name="storefront" size={16} color="#fff" />
              </View>
              <View style={styles.routeInfo}>
                <Text style={styles.routeLabel}>Pharmacie</Text>
                <Text style={styles.routeText}>{item.pharmacie_nom}</Text>
              </View>
            </View>
            
            <View style={styles.routeArrow}>
              <Ionicons name="arrow-down" size={16} color={Colors.primary} />
            </View>
            
            <View style={styles.routeItem}>
              <View style={[styles.routeIcon, { backgroundColor: Colors.primary }]}>
                <Ionicons name="location" size={16} color="#fff" />
              </View>
              <View style={styles.routeInfo}>
                <Text style={styles.routeLabel}>Destination</Text>
                <Text style={styles.routeText}>{item.adresse_livraison}</Text>
              </View>
            </View>
          </View>

          {/* Client Information */}
          <View style={styles.clientCard}>
            <View style={styles.clientHeader}>
              <View style={styles.clientAvatar}>
                <Ionicons name="person" size={16} color={Colors.primary} />
              </View>
              <View style={styles.clientDetails}>
                <Text style={styles.clientName}>{item.client_prenom} {item.client_nom}</Text>
                <View style={styles.clientContact}>
                  <Ionicons name="call-outline" size={12} color={Colors.textSecondary} />
                  <Text style={styles.clientPhone}>{item.client_telephone}</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Instructions */}
          {item.instructions_livraison && (
            <View style={styles.instructionsCard}>
              <View style={styles.instructionsHeader}>
                <Ionicons name="information-circle" size={16} color="#F59E0B" />
                <Text style={styles.instructionsTitle}>Instructions</Text>
              </View>
              <Text style={styles.instructionsText}>{item.instructions_livraison}</Text>
            </View>
          )}

          {/* Order Footer */}
          <View style={styles.orderFooter}>
            <View style={styles.amountCard}>
              <Text style={styles.amountLabel}>Montant de la livraison</Text>
              <Text style={styles.amountValue}>{item.montant_total.toFixed(2)}€</Text>
            </View>

            <View style={styles.actionButtons}>
              {item.statut === 'pret' && (
                <TouchableOpacity
                  style={[styles.actionBtn, styles.startBtn]}
                  onPress={() => startDelivery(item)}
                  activeOpacity={0.8}
                >
                  <LinearGradient colors={['#10B981', '#059669']} style={styles.actionBtnGradient}>
                    <Ionicons name="play" size={18} color="#fff" />
                    <Text style={styles.actionBtnText}>Commencer</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}

              {item.statut === 'en_cours' && (
                <>
                  <TouchableOpacity
                    style={[styles.actionBtn, styles.mapBtn]}
                    onPress={() => goToMap(item)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient colors={['#3B82F6', '#2563EB']} style={styles.actionBtnGradient}>
                      <Ionicons name="map" size={18} color="#fff" />
                      <Text style={styles.actionBtnText}>Carte</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[styles.actionBtn, styles.deliverBtn]}
                    onPress={() => confirmDelivery(item)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient colors={['#059669', '#047857']} style={styles.actionBtnGradient}>
                      <Ionicons name="checkmark" size={18} color="#fff" />
                      <Text style={styles.actionBtnText}>Livrer</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </>
              )}

              {(item.statut === 'en_attente' || item.statut === 'confirmee' || item.statut === 'en_preparation') && (
                <View style={[styles.actionBtn, styles.infoBtn]}>
                  <View style={styles.actionBtnContent}>
                    <Ionicons name="time-outline" size={18} color="#6B7280" />
                    <Text style={[styles.actionBtnText, { color: '#6B7280' }]}>En attente</Text>
                  </View>
                </View>
              )}

              {item.statut === 'livree' && (
                <View style={[styles.actionBtn, styles.completedBtn]}>
                  <View style={styles.actionBtnContent}>
                    <Ionicons name="checkmark-circle" size={18} color="#10B981" />
                    <Text style={[styles.actionBtnText, { color: '#10B981' }]}>Livrée</Text>
                  </View>
                </View>
              )}
            </View>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 10, color: Colors.textSecondary }}>Chargement des livraisons...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Modern Header */}
      <Animated.View 
        style={[
          styles.headerContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <LinearGradient colors={['#1E40AF', '#3B82F6', '#60A5FA']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerTop}>
              <View style={styles.headerLeft}>
                <Text style={styles.headerTitle}>Livraisons</Text>
                <Text style={styles.headerSubtitle}>Gérez vos missions de livraison</Text>
              </View>
              <TouchableOpacity style={styles.refreshBtn} onPress={loadOrders}>
                <Ionicons name="refresh" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.statsContainer}>
              <View style={styles.statCard}>
                <View style={styles.statIconContainer}>
                  <Ionicons name="time" size={20} color="#F59E0B" />
                </View>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>{filteredOrders.filter(o => o.statut === 'en_cours').length}</Text>
                  <Text style={styles.statLabel}>En cours</Text>
                </View>
              </View>
              
              <View style={styles.statCard}>
                <View style={[styles.statIconContainer, { backgroundColor: 'rgba(16, 185, 129, 0.2)' }]}>
                  <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                </View>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>{filteredOrders.filter(o => o.statut === 'livree').length}</Text>
                  <Text style={styles.statLabel}>Livrées</Text>
                </View>
              </View>
              
              <View style={styles.statCard}>
                <View style={[styles.statIconContainer, { backgroundColor: 'rgba(139, 92, 246, 0.2)' }]}>
                  <Ionicons name="hourglass" size={20} color="#8B5CF6" />
                </View>
                <View style={styles.statContent}>
                  <Text style={styles.statValue}>{filteredOrders.filter(o => o.statut === 'pret').length}</Text>
                  <Text style={styles.statLabel}>Prêtes</Text>
                </View>
              </View>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Modern Filter Tabs */}
      <Animated.View 
        style={[
          styles.filtersContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <View style={styles.filterTabs}>
          <TouchableOpacity
            style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
            onPress={() => setFilter('all')}
            activeOpacity={0.7}
          >
            <View style={styles.filterTabContent}>
              <Ionicons name="grid" size={18} color={filter === 'all' ? '#fff' : '#6B7280'} />
              <Text style={[styles.filterTabText, filter === 'all' && styles.filterTabTextActive]}>Toutes</Text>
              <View style={[styles.filterTabBadge, { backgroundColor: filter === 'all' ? 'rgba(255,255,255,0.3)' : '#E5E7EB' }]}>
                <Text style={[styles.filterTabBadgeText, { color: filter === 'all' ? '#fff' : '#6B7280' }]}>
                  {filteredOrders.length}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.filterTab, filter === 'en_cours' && styles.filterTabActive]}
            onPress={() => setFilter('en_cours')}
            activeOpacity={0.7}
          >
            <View style={styles.filterTabContent}>
              <Ionicons name="bicycle" size={18} color={filter === 'en_cours' ? '#fff' : '#F59E0B'} />
              <Text style={[styles.filterTabText, filter === 'en_cours' && styles.filterTabTextActive]}>En cours</Text>
              <View style={[styles.filterTabBadge, { backgroundColor: filter === 'en_cours' ? 'rgba(255,255,255,0.3)' : '#FEF3C7' }]}>
                <Text style={[styles.filterTabBadgeText, { color: filter === 'en_cours' ? '#fff' : '#F59E0B' }]}>
                  {filteredOrders.filter(o => o.statut === 'en_cours').length}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.filterTab, filter === 'livree' && styles.filterTabActive]}
            onPress={() => setFilter('livree')}
            activeOpacity={0.7}
          >
            <View style={styles.filterTabContent}>
              <Ionicons name="checkmark-circle" size={18} color={filter === 'livree' ? '#fff' : '#10B981'} />
              <Text style={[styles.filterTabText, filter === 'livree' && styles.filterTabTextActive]}>Livrées</Text>
              <View style={[styles.filterTabBadge, { backgroundColor: filter === 'livree' ? 'rgba(255,255,255,0.3)' : '#DCFCE7' }]}>
                <Text style={[styles.filterTabBadgeText, { color: filter === 'livree' ? '#fff' : '#10B981' }]}>
                  {filteredOrders.filter(o => o.statut === 'livree').length}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderOrder}
        contentContainerStyle={styles.ordersList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Animated.View 
            style={[
              styles.emptyContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }]
              }
            ]}
          >
            <LinearGradient colors={['#F8FAFC', '#F1F5F9']} style={styles.emptyCard}>
              <Ionicons name="bicycle-outline" size={80} color={Colors.textSecondary} />
              <Text style={styles.emptyTitle}>Aucune livraison</Text>
              <Text style={styles.emptySubtitle}>
                {filter === 'all' 
                  ? 'Vous n\'avez pas encore de livraisons assignées'
                  : `Aucune livraison ${filter === 'en_cours' ? 'en cours' : 'livrée'}`
                }
              </Text>
              <TouchableOpacity style={styles.refreshEmptyBtn} onPress={loadOrders}>
                <Ionicons name="refresh" size={16} color={Colors.primary} />
                <Text style={styles.refreshEmptyText}>Actualiser</Text>
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  
  // Modern Header Styles
  headerContainer: { marginBottom: 24 },
  header: {
    paddingTop: 60,
    paddingBottom: 32,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 12
  },
  headerContent: {
    gap: 20
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  headerLeft: {
    flex: 1
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 6
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500'
  },
  refreshBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4
  },
  
  statsContainer: {
    flexDirection: 'row',
    gap: 16
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backdropFilter: 'blur(10px)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)'
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  statContent: {
    flex: 1
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 2
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600'
  },

  // Modern Filter Styles
  filtersContainer: {
    paddingHorizontal: 24,
    paddingBottom: 20
  },
  filterTabs: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 6,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4
  },
  filterTab: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8
  },
  filterTabActive: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  filterTabContent: {
    alignItems: 'center',
    gap: 6
  },
  filterTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280'
  },
  filterTabTextActive: {
    color: '#fff'
  },
  filterTabBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6
  },
  filterTabBadgeText: {
    fontSize: 10,
    fontWeight: '700'
  },

  // Orders List
  ordersList: {
    paddingHorizontal: 20,
    paddingBottom: 100
  },
  orderCard: {
    marginBottom: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6
  },
  orderGradient: {
    borderRadius: 20,
    overflow: 'hidden'
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9'
  },
  orderInfo: {
    flex: 1
  },
  orderNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4
  },
  orderNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B'
  },
  orderDate: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500'
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 6
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.8)'
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff'
  },

  // Order Content
  orderContent: {
    padding: 20
  },
  routeContainer: {
    marginBottom: 16
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  routeIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center'
  },
  routeInfo: {
    flex: 1
  },
  routeLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 2
  },
  routeText: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600'
  },
  routeArrow: {
    alignItems: 'center',
    marginVertical: 8,
    marginLeft: 16
  },

  // Client Card
  clientCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  clientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  clientAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center'
  },
  clientDetails: {
    flex: 1
  },
  clientName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4
  },
  clientContact: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  clientPhone: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500'
  },

  // Instructions
  instructionsCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FEF3C7'
  },
  instructionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#92400E'
  },
  instructionsText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20
  },

  // Order Footer
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  amountCard: {
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#DCFCE7'
  },
  amountLabel: {
    fontSize: 12,
    color: '#166534',
    fontWeight: '600',
    marginBottom: 4
  },
  amountValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#166534'
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12
  },
  actionBtn: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4
  },
  startBtn: {
    // Style spécifique pour le bouton "Commencer"
  },
  mapBtn: {
    // Style spécifique pour le bouton "Carte"
  },
  deliverBtn: {
    // Style spécifique pour le bouton "Livrer"
  },
  infoBtn: {
    // Style spécifique pour le bouton d'information
  },
  actionBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8
  },
  actionBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 12
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff'
  },
  completedBtn: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#DCFCE7'
  },

  // Empty State
  emptyContainer: {
    paddingHorizontal: 20,
    paddingVertical: 40
  },
  emptyCard: {
    alignItems: 'center',
    padding: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 16,
    marginBottom: 8
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24
  },
  refreshEmptyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
    gap: 8
  },
  refreshEmptyText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary
  }
});
