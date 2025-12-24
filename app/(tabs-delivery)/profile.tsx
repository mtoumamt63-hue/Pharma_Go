import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { apiService } from '../../services/api';

type DeliveryProfile = {
  id: number;
  nom: string;
  prenom: string;
  telephone: string;
  statut: string;
  latitude: number;
  longitude: number;
  zone_livraison: string;
  date_creation: string;
  email: string;
  utilisateur_statut: string;
};

export default function DeliveryProfileScreen() {
  const [profile, setProfile] = useState<DeliveryProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    telephone: '',
    zone_livraison: '',
    statut: 'disponible'
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setLoading(true);
    try {
      // Simulation de données pour mode démo (backend déconnecté)
      setTimeout(() => {
        const demoProfile: DeliveryProfile = {
          id: 1,
          nom: 'Martin',
          prenom: 'Pierre',
          telephone: '06 12 34 56 78',
          email: 'pierre.martin@example.com',
          statut: 'disponible',
          zone_livraison: 'Paris 15ème, 75015',
          date_creation: '2024-01-01T00:00:00Z',
          latitude: 48.8422,
          longitude: 2.3219,
          utilisateur_statut: 'actif'
        };
        
        setProfile(demoProfile);
        setFormData({
          nom: demoProfile.nom,
          prenom: demoProfile.prenom,
          telephone: demoProfile.telephone,
          zone_livraison: demoProfile.zone_livraison,
          statut: demoProfile.statut
        });
        setLoading(false);
      }, 1000);
      
    } catch (error) {
      console.error('Erreur chargement profil:', error);
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const response = await apiService.updateDeliveryProfile(formData);
      if (response.success) {
        Alert.alert('Succès', 'Profil mis à jour avec succès');
        setEditing(false);
        loadProfile(); // Recharger le profil
      } else {
        Alert.alert('Erreur', response.message || 'Impossible de mettre à jour le profil');
      }
    } catch (error) {
      console.error('Erreur mise à jour profil:', error);
      Alert.alert('Erreur', 'Erreur de connexion au serveur');
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Déconnexion',
      'Voulez-vous vraiment vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: async () => {
            try {
              await apiService.logout();
              router.replace('/login');
            } catch (error) {
              console.error('Erreur déconnexion:', error);
              Alert.alert('Erreur', 'Erreur lors de la déconnexion');
            }
          }
        }
      ]
    );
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
        <Text style={{ marginTop: 10, color: Colors.textSecondary }}>Chargement du profil...</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="person-outline" size={64} color={Colors.textSecondary} />
        <Text style={{ marginTop: 16, color: Colors.textSecondary }}>Profil non trouvé</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Enhanced Header */}
        <LinearGradient colors={[Colors.primary, '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <View style={styles.heroContent}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Ionicons name="bicycle" size={32} color="#fff" />
              </View>
              <TouchableOpacity style={styles.editAvatarButton}>
                <Ionicons name="camera" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
            <Text style={styles.name}>{profile.prenom} {profile.nom}</Text>
            <Text style={styles.email}>{profile.email}</Text>
            <View style={styles.statusContainer}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Livreur actif</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(profile.statut) }]}>
              <Text style={styles.statusBadgeText}>{getStatusText(profile.statut)}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>45</Text>
            <Text style={styles.statLabel}>Livraisons</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>En cours</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4.9</Text>
            <Text style={styles.statLabel}>Note</Text>
          </View>
        </View>

        {/* Informations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Informations personnelles</Text>
            <Ionicons name="person-outline" size={20} color={Colors.primary} />
          </View>
          
          <View style={styles.infoItem}>
            <Ionicons name="person-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Nom complet</Text>
              <Text style={styles.infoValue}>{profile.prenom} {profile.nom}</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="call-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Téléphone</Text>
              <Text style={styles.infoValue}>{profile.telephone || 'Non renseigné'}</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="location-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Zone de livraison</Text>
              <Text style={styles.infoValue}>{profile.zone_livraison || 'Non définie'}</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Membre depuis</Text>
              <Text style={styles.infoValue}>
                {new Date(profile.date_creation).toLocaleDateString('fr-FR')}
              </Text>
            </View>
          </View>
        </View>

        {/* Modifier le profil */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Modifier le profil</Text>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setEditing(!editing)}
            >
              <Ionicons name={editing ? "close" : "pencil"} size={16} color={Colors.primary} />
              <Text style={styles.editButtonText}>
                {editing ? 'Annuler' : 'Modifier'}
              </Text>
            </TouchableOpacity>
          </View>

          {editing ? (
            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Prénom</Text>
                <TextInput
                  style={styles.input}
                  value={formData.prenom}
                  onChangeText={(text) => setFormData(prev => ({ ...prev, prenom: text }))}
                  placeholder="Votre prénom"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nom</Text>
                <TextInput
                  style={styles.input}
                  value={formData.nom}
                  onChangeText={(text) => setFormData(prev => ({ ...prev, nom: text }))}
                  placeholder="Votre nom"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Téléphone</Text>
                <TextInput
                  style={styles.input}
                  value={formData.telephone}
                  onChangeText={(text) => setFormData(prev => ({ ...prev, telephone: text }))}
                  placeholder="Votre numéro de téléphone"
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Zone de livraison</Text>
                <TextInput
                  style={styles.input}
                  value={formData.zone_livraison}
                  onChangeText={(text) => setFormData(prev => ({ ...prev, zone_livraison: text }))}
                  placeholder="Ex: Paris 15ème, 75015"
                />
              </View>

              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Enregistrer</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.staticInfo}>
              <Text style={styles.staticText}>
                <Text style={styles.staticLabel}>Prénom:</Text> {profile.prenom}
              </Text>
              <Text style={styles.staticText}>
                <Text style={styles.staticLabel}>Nom:</Text> {profile.nom}
              </Text>
              <Text style={styles.staticText}>
                <Text style={styles.staticLabel}>Téléphone:</Text> {profile.telephone || 'Non renseigné'}
              </Text>
              <Text style={styles.staticText}>
                <Text style={styles.staticLabel}>Zone:</Text> {profile.zone_livraison || 'Non définie'}
              </Text>
            </View>
          )}
        </View>

        {/* Statut rapide */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Changer le statut</Text>
          <View style={styles.statusButtons}>
            <TouchableOpacity
              style={[
                styles.statusButton,
                profile.statut === 'disponible' && styles.statusButtonActive,
                { backgroundColor: profile.statut === 'disponible' ? '#10B981' : '#F3F4F6' }
              ]}
              onPress={() => {
                setFormData(prev => ({ ...prev, statut: 'disponible' }));
                apiService.updateDeliveryProfile({ statut: 'disponible' }).then(() => loadProfile());
              }}
            >
              <Text style={[
                styles.statusButtonText,
                { color: profile.statut === 'disponible' ? '#fff' : Colors.text }
              ]}>
                Disponible
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statusButton,
                profile.statut === 'occupe' && styles.statusButtonActive,
                { backgroundColor: profile.statut === 'occupe' ? '#F59E0B' : '#F3F4F6' }
              ]}
              onPress={() => {
                setFormData(prev => ({ ...prev, statut: 'occupe' }));
                apiService.updateDeliveryProfile({ statut: 'occupe' }).then(() => loadProfile());
              }}
            >
              <Text style={[
                styles.statusButtonText,
                { color: profile.statut === 'occupe' ? '#fff' : Colors.text }
              ]}>
                Occupé
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statusButton,
                profile.statut === 'indisponible' && styles.statusButtonActive,
                { backgroundColor: profile.statut === 'indisponible' ? '#EF4444' : '#F3F4F6' }
              ]}
              onPress={() => {
                setFormData(prev => ({ ...prev, statut: 'indisponible' }));
                apiService.updateDeliveryProfile({ statut: 'indisponible' }).then(() => loadProfile());
              }}
            >
              <Text style={[
                styles.statusButtonText,
                { color: profile.statut === 'indisponible' ? '#fff' : Colors.text }
              ]}>
                Indisponible
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Déconnexion */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#fff" />
          <Text style={styles.logoutButtonText}>Se déconnecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: 50,
  },
  // Hero Section
  hero: {
    paddingTop: 56,
    paddingBottom: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heroContent: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#fff',
    shadowColor: 'rgba(0,0,0,0.2)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  statusText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },

  // Stats Container
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 20,
    padding: 24,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 16,
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 20,
    padding: 24,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 24,
    paddingVertical: 8,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: 6,
  },
  infoValue: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '500',
    lineHeight: 22,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#F0F9FF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E0F2FE',
  },
  editButtonText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  formContainer: {
    marginTop: 8,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.text,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    lineHeight: 22,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  staticInfo: {
    marginTop: 8,
  },
  staticText: {
    fontSize: 16,
    color: Colors.text,
    marginBottom: 8,
  },
  staticLabel: {
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  statusButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statusButtonActive: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  statusButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#FEF2F2',
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#FECACA',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  logoutButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
});
