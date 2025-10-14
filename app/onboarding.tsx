import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: 1,
    title: 'Trouvez vos médicaments',
    description:
      'Recherchez, scannez ou parcourez le catalogue et commandez vos produits facilement.',
    image: require('@/assets/images/R.webp'),
  },
  {
    id: 2,
    title: 'Gestion des pharmacies',
    description:
      'Les pharmaciens gèrent leurs stocks, suivent les ventes et organisent les commandes en temps réel.',
    image: require('@/assets/images/OIP.webp'),
  },
  {
    id: 3,
    title: 'Livraison rapide',
    description:
      'Les livreurs reçoivent les missions instantanément et assurent une livraison rapide et sécurisée.',
    image: require('@/assets/images/happy-cartoon-delivery-man-on-scooter-free-png.webp'),
  },
  {
    id: 4,
    title: 'Un écosystème connecté',
    description:
      'Clients, pharmacies et livreurs interagissent dans une seule application fluide et fiable.',
    image: require('@/assets/images/R.png'),
  },
];

type Role = 'client' | 'pharmacy' | 'delivery';
type ActionType = 'login' | 'register' | null;

const roles: { value: Role; label: string; icon: string }[] = [
  { value: 'client', label: 'Client', icon: 'person-outline' },
  { value: 'pharmacy', label: 'Pharmacie', icon: 'storefront-outline' },
  { value: 'delivery', label: 'Livreur', icon: 'car-outline' },
];

export default function OnboardingScreen() {
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [actionType, setActionType] = useState<ActionType>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const scrollRef = useRef<ScrollView>(null);

  const openRoleModal = (type: ActionType) => {
    setActionType(type);
    setShowRoleModal(true);
  };

  const handleSelectRole = (role: Role) => {
    setSelectedRole(role);
    if (actionType === 'login') {
      if (role === 'delivery') router.push('/login');
      else if (role === 'client') router.push('/login-client');
      else if (role === 'pharmacy') router.push('/login-pharmacy');
    } else if (actionType === 'register') {
      if (role === 'delivery') router.push('/register');
      else if (role === 'client') router.push('/register-client');
      else if (role === 'pharmacy') router.push('/register-pharmacy');
    }
    setShowRoleModal(false);
  };

  const handleScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentSlide(slideIndex);
  };

  return (
    <View style={styles.container}>
      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {slides.map((s) => (
          <View key={s.id} style={[styles.slide, { width }]}>
            <Image source={s.image} style={styles.image} />
            <Text style={styles.title}>{s.title}</Text>
            <Text style={styles.description}>{s.description}</Text>
          </View>
        ))}
      </ScrollView>


      {/* Footer avec boutons */}
      <View style={styles.footer}>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => openRoleModal('login')}
          >
            <Text style={styles.primaryButtonText}>LOGIN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => openRoleModal('register')}
          >
            <Text style={styles.secondaryButtonText}>REGISTER</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Modal sélection rôle */}
      <Modal
        visible={showRoleModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowRoleModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowRoleModal(false)}
        >
          <View style={styles.dropdownContainer}>
            {roles.map((role) => (
              <TouchableOpacity
                key={role.value}
                style={[
                  styles.dropdownItem,
                  selectedRole === role.value && styles.dropdownItemSelected,
                ]}
                onPress={() => handleSelectRole(role.value)}
              >
                <Ionicons
                  name={role.icon as any}
                  size={20}
                  color={selectedRole === role.value ? '#00796B' : '#333'}
                />
                <Text
                  style={[
                    styles.dropdownItemText,
                    selectedRole === role.value && styles.dropdownItemTextSelected,
                  ]}
                >
                  {role.label}
                </Text>
                {selectedRole === role.value && (
                  <Ionicons name="checkmark" size={20} color="#00796B" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  slide: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  image: {
    width: width * 1.00,
    height: height * 0.38,
    resizeMode: 'contain',
    marginBottom: 25,
    marginTop: 45,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1E1E1E',
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  pagination: {
    position: 'absolute',
    bottom: 120, // juste au-dessus des boutons
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#DDE6FF',
    marginHorizontal: 5,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 12,
    height: 12,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 28,
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
  },
  actions: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: Colors.primary,
    fontSize: 17,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 8,
    minWidth: 220,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  dropdownItemSelected: {
    backgroundColor: '#E0F2F1',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#1E1E1E',
    marginLeft: 12,
    flex: 1,
  },
  dropdownItemTextSelected: {
    color: '#00796B',
    fontWeight: '600',
  },
});
