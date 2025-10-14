import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

// const { width } = Dimensions.get('window'); // Non utilisé

interface PrescriptionCameraProps {
  onPhotoTaken: (photoUri: string) => void;
  onClose: () => void;
}

export const PrescriptionCamera: React.FC<PrescriptionCameraProps> = ({
  onPhotoTaken,
  onClose,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const takePhoto = async () => {
    try {
      // Simulation de prise de photo pour le mode démo
      const mockPhotoUri = 'https://via.placeholder.com/400x300/00796B/FFFFFF?text=Photo+Ordonnance';
      setSelectedImage(mockPhotoUri);
    } catch {
      Alert.alert('Erreur', 'Impossible de prendre la photo. Veuillez réessayer.');
    }
  };

  const pickImage = async () => {
    try {
      // Simulation de sélection d'image pour le mode démo
      const mockPhotoUri = 'https://via.placeholder.com/400x300/4CAF50/FFFFFF?text=Image+Galerie';
      setSelectedImage(mockPhotoUri);
    } catch {
      Alert.alert('Erreur', 'Impossible de sélectionner l&apos;image. Veuillez réessayer.');
    }
  };

  const sendToPharmacist = async () => {
    if (!selectedImage) return;

    setIsProcessing(true);
    
    // Simulation de l'envoi au pharmacien
    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        'Ordonnance envoyée !',
        'Votre ordonnance a été envoyée au pharmacien. Vous recevrez une notification une fois qu&apos;elle sera prête.',
        [
          {
            text: 'OK',
            onPress: () => {
              onPhotoTaken(selectedImage);
              onClose();
            },
          },
        ]
      );
    }, 2000);
  };

  const retakePhoto = () => {
    setSelectedImage(null);
  };

  return (
    <Modal visible={true} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Photo d&apos;ordonnance</Text>
          <View style={styles.placeholder} />
        </View>

        {!selectedImage ? (
          /* Camera Selection */
          <View style={styles.cameraSelectionContainer}>
            <View style={styles.illustrationContainer}>
              <View style={styles.cameraIcon}>
                <Ionicons name="camera" size={60} color={Colors.primary} />
              </View>
              <View style={styles.prescriptionIcon}>
                <Ionicons name="document-text" size={40} color={Colors.primary} />
              </View>
            </View>

            <Text style={styles.title}>Prenez une photo de votre ordonnance</Text>
            <Text style={styles.subtitle}>
              Assurez-vous que l&apos;ordonnance est bien lisible et que tous les détails sont visibles
            </Text>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.primaryButton} onPress={takePhoto}>
                <Ionicons name="camera" size={24} color={Colors.white} />
                <Text style={styles.primaryButtonText}>Prendre une photo</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.secondaryButton} onPress={pickImage}>
                <Ionicons name="images" size={24} color={Colors.primary} />
                <Text style={styles.secondaryButtonText}>Choisir depuis la galerie</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          /* Photo Preview */
          <View style={styles.previewContainer}>
            <Image source={{ uri: selectedImage }} style={styles.previewImage} />
            
            <View style={styles.previewActions}>
              <TouchableOpacity style={styles.retakeButton} onPress={retakePhoto}>
                <Ionicons name="refresh" size={20} color={Colors.primary} />
                <Text style={styles.retakeButtonText}>Reprendre</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.sendButton, isProcessing && styles.sendButtonDisabled]} 
                onPress={sendToPharmacist}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <View style={styles.processingIndicator}>
                    <Text style={styles.processingText}>Envoi en cours...</Text>
                  </View>
                ) : (
                  <>
                    <Ionicons name="send" size={20} color={Colors.white} />
                    <Text style={styles.sendButtonText}>Envoyer au pharmacien</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <View style={styles.instructionItem}>
            <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
            <Text style={styles.instructionText}>Ordonnance bien lisible</Text>
          </View>
          <View style={styles.instructionItem}>
            <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
            <Text style={styles.instructionText}>Tous les détails visibles</Text>
          </View>
          <View style={styles.instructionItem}>
            <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
            <Text style={styles.instructionText}>Éclairage suffisant</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  closeButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  placeholder: {
    width: 40,
  },
  cameraSelectionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  illustrationContainer: {
    position: 'relative',
    marginBottom: 40,
  },
  cameraIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  prescriptionIcon: {
    position: 'absolute',
    bottom: -10,
    right: -10,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: Colors.white,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  secondaryButtonText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  previewContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  previewImage: {
    width: '100%',
    height: 400,
    borderRadius: 12,
    marginBottom: 20,
  },
  previewActions: {
    flexDirection: 'row',
    gap: 16,
  },
  retakeButton: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  retakeButtonText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  sendButton: {
    flex: 2,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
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
  sendButtonDisabled: {
    opacity: 0.7,
  },
  sendButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  processingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  processingText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  instructionsContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
