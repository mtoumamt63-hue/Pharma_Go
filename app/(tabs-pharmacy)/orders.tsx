import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { apiService } from '../../services/api';

type Order = { 
  id: number; 
  client_nom: string; 
  client_prenom: string; 
  statut: 'en_attente' | 'confirmee' | 'en_preparation' | 'pret' | 'en_livraison' | 'livree' | 'annulee'; 
  montant_total: number; 
  date_commande: string; 
  numero_commande: string;
};

export default function PharmacyOrdersScreen() {
  const [data, setData] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Order['statut']>('all');
  const [query, setQuery] = useState('');

  // Charger les commandes depuis l'API
  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      
      // Simulation de données pour mode démo (backend déconnecté)
      setTimeout(() => {
        setData([
          {
            id: 1,
            numero_commande: 'CMD-2024-001',
            client_nom: 'Dupont',
            client_prenom: 'Jean',
            statut: 'en_attente',
            montant_total: 45.50,
            date_commande: '2024-01-15T10:30:00Z'
          },
          {
            id: 2,
            numero_commande: 'CMD-2024-002',
            client_nom: 'Martin',
            client_prenom: 'Marie',
            statut: 'confirmee',
            montant_total: 32.75,
            date_commande: '2024-01-15T14:15:00Z'
          },
          {
            id: 3,
            numero_commande: 'CMD-2024-003',
            client_nom: 'Bernard',
            client_prenom: 'Pierre',
            statut: 'en_preparation',
            montant_total: 67.25,
            date_commande: '2024-01-14T16:45:00Z'
          },
          {
            id: 4,
            numero_commande: 'CMD-2024-004',
            client_nom: 'Leroy',
            client_prenom: 'Sophie',
            statut: 'pret',
            montant_total: 28.90,
            date_commande: '2024-01-14T18:20:00Z'
          },
          {
            id: 5,
            numero_commande: 'CMD-2024-005',
            client_nom: 'Moreau',
            client_prenom: 'Thomas',
            statut: 'livree',
            montant_total: 52.40,
            date_commande: '2024-01-13T11:10:00Z'
          }
        ]);
        setLoading(false);
      }, 1000);
      
    } catch (error) {
      console.error('Erreur chargement commandes:', error);
      setData([]);
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    let list = filter === 'all' ? data : data.filter(o => o.statut === filter);
    const s = query.trim().toLowerCase();
    if (s) list = list.filter(o => 
      `${o.client_nom} ${o.client_prenom}`.toLowerCase().includes(s) || 
      o.numero_commande.toLowerCase().includes(s)
    );
    return list;
  }, [filter, data, query]);

  const changeStatus = async (id: number) => {
    const order = data.find(o => o.id === id);
    if (!order) return;

    const statusOrder: Array<Exclude<Order['statut'], 'annulee'>> = ['en_attente', 'confirmee', 'en_preparation', 'pret', 'en_livraison', 'livree'];
    if (order.statut === 'annulee') {
      Alert.alert('Erreur', 'Impossible de modifier le statut d\'une commande annulée');
      return;
    }
    const currentIndex = statusOrder.indexOf(order.statut as Exclude<Order['statut'], 'annulee'>);
    const nextStatus = statusOrder[Math.min(currentIndex + 1, statusOrder.length - 1)];

    try {
      const response = await apiService.updateOrderStatus(id, nextStatus);
      if (response.success) {
        Alert.alert('Succès', 'Statut mis à jour avec succès');
        loadOrders(); // Recharger la liste
      } else {
        Alert.alert('Erreur', response.message || 'Erreur lors de la mise à jour');
      }
    } catch (error) {
      console.error('Erreur mise à jour statut:', error);
      Alert.alert('Erreur', 'Erreur de connexion au serveur');
    }
  };

  const statusLabel = (s: Order['statut']) => ({ 
    en_attente: 'En attente', 
    confirmee: 'Confirmée', 
    en_preparation: 'En préparation', 
    pret: 'Prête',
    en_livraison: 'En livraison', 
    livree: 'Livrée',
    annulee: 'Annulée'
  }[s]);
  
  const statusColor = (s: Order['statut']) => ({ 
    en_attente: '#FFD54F', 
    confirmee: '#90CAF9', 
    en_preparation: '#FFAB91', 
    pret: '#81C784',
    en_livraison: '#FFB74D', 
    livree: '#A5D6A7',
    annulee: '#E57373'
  }[s]);

  const renderHeader = () => (
    <View style={styles.header}>
      <LinearGradient colors={[Colors.primary, '#3B82F6']} style={styles.headerGradient}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Historique des Commandes</Text>
          <Text style={styles.subtitle}>Suivez et gérez toutes vos commandes</Text>
        </View>
      </LinearGradient>
      
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Rechercher par client ou numéro..." 
            placeholderTextColor={Colors.textSecondary} 
            value={query} 
            onChangeText={setQuery} 
          />
        </View>
      </View>

      <View style={styles.filtersContainer}>
        <Text style={styles.filtersTitle}>Filtrer par statut</Text>
        <View style={styles.filters}>
          {(['all', 'en_attente', 'confirmee', 'en_preparation', 'pret', 'en_livraison', 'livree'] as const).map(key => (
            <TouchableOpacity 
              key={key} 
              style={[styles.filterBtn, filter === key && styles.filterActive]} 
              onPress={() => setFilter(key)}
              activeOpacity={0.7}
            >
              <Text style={[styles.filterText, filter === key && styles.filterTextActive]}>
                {key === 'all' ? 'Toutes' : statusLabel(key)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 10, color: Colors.textSecondary }}>Chargement des commandes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id.toString()}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{ paddingBottom: 60 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.clientInfo}>
                <View style={styles.clientAvatar}>
                  <Ionicons name="person" size={20} color={Colors.primary} />
                </View>
                <View>
                  <Text style={styles.cardTitle}>{`${item.client_nom} ${item.client_prenom}`}</Text>
                  <Text style={styles.cardNumber}>{item.numero_commande}</Text>
                </View>
              </View>
              <View style={[styles.badge, { backgroundColor: statusColor(item.statut) }]}>
                <Text style={styles.badgeText}>{statusLabel(item.statut)}</Text>
              </View>
            </View>
            
            <View style={styles.cardBody}>
              <View style={styles.cardMeta}>
                <View style={styles.metaItem}>
                  <Ionicons name="calendar" size={16} color={Colors.textSecondary} />
                  <Text style={styles.metaText}>{new Date(item.date_commande).toLocaleDateString('fr-FR')}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="time" size={16} color={Colors.textSecondary} />
                  <Text style={styles.metaText}>{new Date(item.date_commande).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.cardFooter}>
              <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.total}>{item.montant_total.toFixed(2)}€</Text>
              </View>
              {item.statut !== 'livree' && item.statut !== 'annulee' && (
                <TouchableOpacity 
                  style={styles.actionBtn} 
                  onPress={() => changeStatus(item.id)}
                  activeOpacity={0.8}
                >
                  <LinearGradient colors={[Colors.primary, '#3B82F6']} style={styles.actionGradient}>
                    <Ionicons name="arrow-forward" size={16} color="#fff" />
                    <Text style={styles.actionText}>Suivant</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <Ionicons name="receipt-outline" size={48} color={Colors.textSecondary} />
            <Text style={{ marginTop: 10, fontSize: 16, fontWeight: '900', color: Colors.text }}>Aucune commande</Text>
            <Text style={{ color: Colors.textSecondary, marginTop: 4 }}>Vous n&apos;avez pas encore de commandes.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8FAFC' 
  },
  
  // Header Styles
  header: { 
    paddingTop: 60,
    marginBottom: 20,
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerContent: {
    alignItems: 'center',
  },
  title: { 
    fontSize: 24, 
    fontWeight: '800', 
    color: '#fff', 
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  
  // Search Section
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  searchBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    paddingHorizontal: 16, 
    paddingVertical: 12, 
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  searchInput: { 
    flex: 1, 
    color: Colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
  
  // Filters Section
  filtersContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  filtersTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  filters: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8, 
  },
  filterBtn: { 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    paddingHorizontal: 16, 
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  filterActive: { 
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: { 
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  filterTextActive: { 
    color: '#fff', 
    fontWeight: '700' 
  },

  // Card Styles
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    marginHorizontal: 20, 
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 16,
  },
  clientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  clientAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: Colors.text,
    marginBottom: 2,
  },
  cardNumber: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  badge: { 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  badgeText: { 
    color: '#fff', 
    fontWeight: '700', 
    fontSize: 12,
  },
  
  // Card Body
  cardBody: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  cardMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  
  // Card Footer
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 16,
    backgroundColor: '#F8FAFC',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  totalContainer: {
    alignItems: 'flex-start',
  },
  totalLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: 2,
  },
  total: { 
    color: Colors.primary, 
    fontWeight: '800',
    fontSize: 18,
  },
  actionBtn: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: { 
    color: '#fff', 
    fontWeight: '700',
    fontSize: 14,
  },
});
