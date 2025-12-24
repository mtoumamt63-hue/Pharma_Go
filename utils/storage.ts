import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Service de persistance des données avec AsyncStorage
 * Fournit des méthodes typées pour stocker et récupérer des données
 */

const STORAGE_PREFIX = '@pharmago:';

export class StorageService {
  /**
   * Sauvegarder une valeur
   */
  static async setItem<T>(key: string, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(`${STORAGE_PREFIX}${key}`, jsonValue);
    } catch (error) {
      console.error(`Erreur lors de la sauvegarde de ${key}:`, error);
      throw error;
    }
  }

  /**
   * Récupérer une valeur
   */
  static async getItem<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(`${STORAGE_PREFIX}${key}`);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Erreur lors de la récupération de ${key}:`, error);
      return null;
    }
  }

  /**
   * Supprimer une valeur
   */
  static async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(`${STORAGE_PREFIX}${key}`);
    } catch (error) {
      console.error(`Erreur lors de la suppression de ${key}:`, error);
      throw error;
    }
  }

  /**
   * Supprimer toutes les clés du préfixe
   */
  static async clear(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const appKeys = keys.filter(key => key.startsWith(STORAGE_PREFIX));
      await AsyncStorage.multiRemove(appKeys);
    } catch (error) {
      console.error('Erreur lors du nettoyage du stockage:', error);
      throw error;
    }
  }

  /**
   * Récupérer plusieurs valeurs
   */
  static async getMultiple<T>(keys: string[]): Promise<Record<string, T | null>> {
    try {
      const prefixedKeys = keys.map(key => `${STORAGE_PREFIX}${key}`);
      const values = await AsyncStorage.multiGet(prefixedKeys);
      const result: Record<string, T | null> = {};
      
      values.forEach(([key, value]) => {
        const originalKey = key.replace(STORAGE_PREFIX, '');
        result[originalKey] = value != null ? JSON.parse(value) : null;
      });
      
      return result;
    } catch (error) {
      console.error('Erreur lors de la récupération multiple:', error);
      return {};
    }
  }

  /**
   * Sauvegarder plusieurs valeurs
   */
  static async setMultiple(items: Record<string, any>): Promise<void> {
    try {
      const entries: [string, string][] = Object.entries(items).map(([key, value]) => [
        `${STORAGE_PREFIX}${key}`,
        JSON.stringify(value),
      ] as [string, string]);
      await AsyncStorage.multiSet(entries);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde multiple:', error);
      throw error;
    }
  }
}

// Clés de stockage prédéfinies
export const STORAGE_KEYS = {
  // Authentification
  TOKEN: 'token',
  USER: 'user',
  REFRESH_TOKEN: 'refresh_token',
  
  // Préférences utilisateur
  THEME: 'theme',
  LANGUAGE: 'language',
  NOTIFICATIONS_ENABLED: 'notifications_enabled',
  
  // Cache
  CACHE_PHARMACIES: 'cache:pharmacies',
  CACHE_PRODUCTS: 'cache:products',
  CACHE_ORDERS: 'cache:orders',
  
  // Panier
  CART: 'cart',
  
  // Favoris
  FAVORITES: 'favorites',
} as const;

