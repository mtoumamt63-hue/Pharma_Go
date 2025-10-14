import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { apiService } from '../services/api';

export default function PharmacyVerificationScreen() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    numero_agrement: '',
    nom_pharmacien: '',
    prenom_pharmacien: '',
    telephone_pro: '',
    adresse_complete: '',
    code_postal: '',
    ville: '',
    siret: '',
    rcs: '',
    assurance_professionnelle: '',
    date_creation_pharmacie: '',
    surface_pharmacie: '',
    nombre_employes: '',
    services_proposes: '',
    horaires_detaillees: '',
  });

  const handleSubmit = async () => {
    // Validation des champs obligatoires
    const requiredFields = [
      'numero_agrement', 'nom_pharmacien', 'prenom_pharmacien', 
      'telephone_pro', 'adresse_complete', 'code_postal', 'ville'
    ];
    
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
    
    if (missingFields.length > 0) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    setLoading(true);

    try {
      const response = await apiService.submitPharmacyValidation(formData);
      
      if (response.success) {
        Alert.alert(
          'Demande envoyée',
          'Votre demande de validation a été envoyée avec succès. Elle sera traitée dans les 24-48h.',
          [
            {
              text: 'OK',
              onPress: () => {
                // Rediriger vers le dashboard pharmacie
                router.replace('/(tabs-pharmacy)/home');
              },
            },
          ]
        );
      } else {
        Alert.alert('Erreur', response.message || 'Erreur lors de l\'envoi de la demande');
      }
    } catch (error) {
      console.error('Erreur validation:', error);
      Alert.alert('Erreur', 'Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Header */}
          <View style={styles.header}>
            <Image
              source={require('@/assets/images/Logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.title}>Validation Pharmacie</Text>
            <Text style={styles.subtitle}>
              Complétez ces informations pour valider votre statut de pharmacie
            </Text>
          </View>

          {/* Informations légales obligatoires */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informations légales obligatoires</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Numéro d&apos;agrément *</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: 75-123-456-789"
                value={formData.numero_agrement}
                onChangeText={(text) => updateField('numero_agrement', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Nom du pharmacien titulaire *</Text>
              <TextInput
                style={styles.input}
                placeholder="Nom de famille"
                value={formData.nom_pharmacien}
                onChangeText={(text) => updateField('nom_pharmacien', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Prénom du pharmacien titulaire *</Text>
              <TextInput
                style={styles.input}
                placeholder="Prénom"
                value={formData.prenom_pharmacien}
                onChangeText={(text) => updateField('prenom_pharmacien', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Téléphone professionnel *</Text>
              <TextInput
                style={styles.input}
                placeholder="01 23 45 67 89"
                keyboardType="phone-pad"
                value={formData.telephone_pro}
                onChangeText={(text) => updateField('telephone_pro', text)}
              />
            </View>
          </View>

          {/* Adresse complète */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Adresse complète de la pharmacie</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Adresse complète *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="123 Rue de la Pharmacie"
                multiline
                value={formData.adresse_complete}
                onChangeText={(text) => updateField('adresse_complete', text)}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputContainer, styles.halfWidth]}>
                <Text style={styles.label}>Code postal *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="75001"
                  keyboardType="numeric"
                  value={formData.code_postal}
                  onChangeText={(text) => updateField('code_postal', text)}
                />
              </View>

              <View style={[styles.inputContainer, styles.halfWidth]}>
                <Text style={styles.label}>Ville *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Paris"
                  value={formData.ville}
                  onChangeText={(text) => updateField('ville', text)}
                />
              </View>
            </View>
          </View>

          {/* Informations complémentaires */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informations complémentaires</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Numéro SIRET</Text>
              <TextInput
                style={styles.input}
                placeholder="123 456 789 01234"
                keyboardType="numeric"
                value={formData.siret}
                onChangeText={(text) => updateField('siret', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>RCS (Registre du Commerce)</Text>
              <TextInput
                style={styles.input}
                placeholder="RCS Paris 123 456 789"
                value={formData.rcs}
                onChangeText={(text) => updateField('rcs', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Assurance professionnelle</Text>
              <TextInput
                style={styles.input}
                placeholder="Nom de la compagnie d'assurance"
                value={formData.assurance_professionnelle}
                onChangeText={(text) => updateField('assurance_professionnelle', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Date de création de la pharmacie</Text>
              <TextInput
                style={styles.input}
                placeholder="JJ/MM/AAAA"
                value={formData.date_creation_pharmacie}
                onChangeText={(text) => updateField('date_creation_pharmacie', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Surface de la pharmacie (m²)</Text>
              <TextInput
                style={styles.input}
                placeholder="120"
                keyboardType="numeric"
                value={formData.surface_pharmacie}
                onChangeText={(text) => updateField('surface_pharmacie', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Nombre d&apos;employés</Text>
              <TextInput
                style={styles.input}
                placeholder="5"
                keyboardType="numeric"
                value={formData.nombre_employes}
                onChangeText={(text) => updateField('nombre_employes', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Services proposés</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Analyse, vaccination, conseil pharmaceutique..."
                multiline
                value={formData.services_proposes}
                onChangeText={(text) => updateField('services_proposes', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Horaires détaillées</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Lun-Ven: 8h-20h, Sam: 8h-18h, Dim: fermé"
                multiline
                value={formData.horaires_detaillees}
                onChangeText={(text) => updateField('horaires_detaillees', text)}
              />
            </View>
          </View>

          {/* Avertissement */}
          <View style={styles.warningBox}>
            <Ionicons name="warning" size={20} color="#FF6B35" />
            <Text style={styles.warningText}>
              Ces informations seront vérifiées par nos équipes. 
              Toute fausse déclaration entraînera la suspension de votre compte.
            </Text>
          </View>

          {/* Bouton de soumission */}
          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
                <Text style={styles.submitButtonText}>Envoyer la demande de validation</Text>
              </>
            )}
          </TouchableOpacity>

          <Text style={styles.footerText}>
            Vous recevrez une réponse dans les 24-48h par email.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#00796B',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#00796B',
    marginBottom: 15,
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#E0E0E0',
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  warningText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#E65100',
    lineHeight: 20,
  },
  submitButton: {
    backgroundColor: '#00796B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  submitButtonDisabled: {
    backgroundColor: '#BDBDBD',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
});
