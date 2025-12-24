import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { apiService } from '../../services/api';

type PharmacyProfile = {
  id: number;
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
  latitude: number;
  longitude: number;
  note_moyenne: number;
  statut: string;
  horaires_ouverture?: any;
  services?: any;
};

export default function PharmacyProfileScreen() {
  const [profile, setProfile] = useState<PharmacyProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    adresse: '',
    telephone: '',
    email: '',
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      
      // Simulation de données pour mode démo (backend déconnecté)
      setTimeout(() => {
        const demoProfile: PharmacyProfile = {
          id: 1,
          nom: 'Pharmacie Centrale Demo',
          adresse: '123 Avenue des Champs-Élysées, 75008 Paris',
          telephone: '01 23 45 67 89',
          email: 'contact@pharmacie-centrale-demo.fr',
          statut: 'active',
          latitude: 48.8566,
          longitude: 2.3522,
          note_moyenne: 4.5
        };
        
        setProfile(demoProfile);
        setFormData({
          nom: demoProfile.nom,
          adresse: demoProfile.adresse,
          telephone: demoProfile.telephone,
          email: demoProfile.email,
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
      const response = await apiService.updatePharmacyProfile(formData);
      if (response.success) {
        Alert.alert('Succès', 'Profil mis à jour avec succès');
        setEditing(false);
        loadProfile(); // Recharger le profil
      } else {
        Alert.alert('Erreur', response.message || 'Erreur lors de la mise à jour');
      }
    } catch (error) {
      console.error('Erreur mise à jour:', error);
      Alert.alert('Erreur', 'Erreur de connexion au serveur');
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: async () => {
            await apiService.logout();
            router.replace('/login-pharmacy');
          },
        },
      ]
    );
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
        <Text style={{ color: Colors.textSecondary }}>Erreur de chargement du profil</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Enhanced Header */}
      <LinearGradient colors={[Colors.primary, '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
        <View style={styles.heroContent}>
          <View style={styles.avatarContainer}>
            <Image source={require('@/assets/images/Logo.png')} style={styles.avatar} />
            <TouchableOpacity style={styles.editAvatarButton}>
              <Ionicons name="camera" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>{profile.nom}</Text>
          <Text style={styles.email}>{profile.email}</Text>
          <View style={styles.statusContainer}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>Pharmacie active</Text>
          </View>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.rating}>{(profile.note_moyenne || 4.5).toFixed(1)}</Text>
            <Text style={styles.reviewCount}>(24 avis)</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>156</Text>
            <Text style={styles.statLabel}>Commandes</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Ordonnances</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4.5</Text>
            <Text style={styles.statLabel}>Note</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Informations de contact</Text>
            <Ionicons name="information-circle-outline" size={20} color={Colors.primary} />
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Adresse</Text>
              <Text style={styles.infoValue}>{profile.adresse}</Text>
            </View>
          </View>
          {profile.telephone && (
            <View style={styles.infoRow}>
              <Ionicons name="call-outline" size={20} color={Colors.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Téléphone</Text>
                <Text style={styles.infoValue}>{profile.telephone}</Text>
              </View>
            </View>
          )}
          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>{profile.email}</Text>
            </View>
          </View>
          {profile.horaires_ouverture && (
            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={20} color={Colors.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Horaires</Text>
                <Text style={styles.infoValue}>Lun-Sam: 8h-20h</Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Modifier le profil</Text>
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
            <>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nom de la pharmacie</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="Nom" 
                  value={formData.nom}
                  onChangeText={(text) => setFormData({...formData, nom: text})}
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Adresse</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="Adresse" 
                  value={formData.adresse}
                  onChangeText={(text) => setFormData({...formData, adresse: text})}
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="Email" 
                  keyboardType="email-address" 
                  value={formData.email}
                  onChangeText={(text) => setFormData({...formData, email: text})}
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Téléphone</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="Téléphone" 
                  keyboardType="phone-pad" 
                  value={formData.telephone}
                  onChangeText={(text) => setFormData({...formData, telephone: text})}
                />
              </View>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Enregistrer les modifications</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.infoDisplay}>
              <View style={styles.infoRow}>
                <Ionicons name="business-outline" size={20} color={Colors.primary} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Nom</Text>
                  <Text style={styles.infoValue}>{profile.nom}</Text>
                </View>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="location-outline" size={20} color={Colors.primary} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Adresse</Text>
                  <Text style={styles.infoValue}>{profile.adresse}</Text>
                </View>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="mail-outline" size={20} color={Colors.primary} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Email</Text>
                  <Text style={styles.infoValue}>{profile.email}</Text>
                </View>
              </View>
              {profile.telephone && (
                <View style={styles.infoRow}>
                  <Ionicons name="call-outline" size={20} color={Colors.primary} />
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Téléphone</Text>
                    <Text style={styles.infoValue}>{profile.telephone}</Text>
                  </View>
                </View>
              )}
            </View>
          )}
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <Ionicons name="settings-outline" size={20} color={Colors.primary} />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Paramètres</Text>
                <Text style={styles.menuSubtitle}>Préférences de l&apos;application</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color={Colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <Ionicons name="help-circle-outline" size={20} color={Colors.primary} />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Aide & Support</Text>
                <Text style={styles.menuSubtitle}>FAQ et contact</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  
  // Hero Section
  hero: { paddingTop: 56, paddingBottom: 32, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  heroContent: { alignItems: 'center' },
  avatarContainer: { position: 'relative' },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 4, borderColor: '#fff', shadowColor: 'rgba(0,0,0,0.2)', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 8 },
  editAvatarButton: { position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#fff' },
  name: { color: '#fff', marginTop: 16, fontSize: 22, fontWeight: '800' },
  email: { color: 'rgba(255,255,255,0.9)', marginTop: 4, fontSize: 16 },
  statusContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 6 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#10B981' },
  statusText: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  ratingContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 12, 
    gap: 6 
  },
  rating: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#fff' 
  },
  reviewCount: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginLeft: 4
  },

  content: { paddingBottom: 24 },
  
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
    borderColor: '#F1F5F9'
  },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 28, fontWeight: '800', color: Colors.primary, marginBottom: 6 },
  statLabel: { fontSize: 13, color: Colors.textSecondary, fontWeight: '600', textAlign: 'center' },
  statDivider: { width: 1, height: 40, backgroundColor: '#F1F5F9', marginHorizontal: 16 },

  // Card Styles
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 24, 
    marginHorizontal: 16, 
    marginBottom: 20, 
    shadowColor: Colors.shadow, 
    shadowOffset: { width: 0, height: 6 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 12, 
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
  
  // Info Rows
  infoRow: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    gap: 16, 
    marginBottom: 24,
    paddingVertical: 8
  },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 13, color: Colors.textSecondary, fontWeight: '600', marginBottom: 6 },
  infoValue: { fontSize: 16, color: Colors.text, fontWeight: '500', lineHeight: 22 },
  
  // Input Groups
  inputGroup: { marginBottom: 20 },
  inputLabel: { fontSize: 14, color: Colors.textSecondary, fontWeight: '600', marginBottom: 8 },
  
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  rowText: { color: Colors.text, flex: 1 },

  input: { 
    backgroundColor: '#F8FAFC', 
    borderRadius: 14, 
    paddingHorizontal: 18, 
    paddingVertical: 14, 
    color: Colors.text, 
    fontSize: 16, 
    borderWidth: 1, 
    borderColor: '#E2E8F0',
    lineHeight: 22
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
    borderColor: '#E0F2FE'
  },
  editButtonText: { 
    color: Colors.primary, 
    fontSize: 14, 
    fontWeight: '600' 
  },

  infoDisplay: {
    marginTop: 8
  },
  infoText: {
    fontSize: 14,
    color: Colors.text,
    marginTop: 6,
    lineHeight: 20
  },

  saveButton: { 
    backgroundColor: Colors.primary, 
    borderRadius: 16, 
    paddingVertical: 18, 
    alignItems: 'center', 
    marginTop: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  
  // Menu Styles
  menuContainer: { marginHorizontal: 16, marginBottom: 24 },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    backgroundColor: '#fff', 
    borderRadius: 18, 
    padding: 18, 
    marginBottom: 12, 
    shadowColor: Colors.shadow, 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.08, 
    shadowRadius: 8, 
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  menuIcon: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: '#F0F9FF', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#E0F2FE'
  },
  menuText: { flex: 1 },
  menuTitle: { fontSize: 16, fontWeight: '600', color: Colors.text, marginBottom: 4 },
  menuSubtitle: { fontSize: 13, color: Colors.textSecondary, lineHeight: 18 },

  // Logout Button
  logoutButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 10, 
    backgroundColor: '#FEF2F2', 
    marginHorizontal: 16, 
    paddingVertical: 18, 
    borderRadius: 18, 
    borderWidth: 1, 
    borderColor: '#FECACA',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  logoutText: { color: '#EF4444', fontSize: 16, fontWeight: '600' },
});
