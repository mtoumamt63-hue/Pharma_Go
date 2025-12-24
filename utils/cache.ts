import { StorageService, STORAGE_KEYS } from './storage';

/**
 * Service de cache pour les données API
 * Permet de mettre en cache les données avec expiration
 */

interface CacheItem<T> {
  data: T;
  timestamp: number;
  expiresIn: number; // en millisecondes
}

export class CacheService {
  /**
   * Mettre en cache une donnée
   */
  static async set<T>(key: string, data: T, expiresIn: number = 5 * 60 * 1000): Promise<void> {
    const cacheItem: CacheItem<T> = {
      data,
      timestamp: Date.now(),
      expiresIn,
    };
    await StorageService.setItem(`cache:${key}`, cacheItem);
  }

  /**
   * Récupérer une donnée du cache
   */
  static async get<T>(key: string): Promise<T | null> {
    try {
      const cacheItem = await StorageService.getItem<CacheItem<T>>(`cache:${key}`);
      
      if (!cacheItem) {
        return null;
      }

      // Vérifier si le cache a expiré
      const now = Date.now();
      const age = now - cacheItem.timestamp;
      
      if (age > cacheItem.expiresIn) {
        // Cache expiré, le supprimer
        await this.remove(key);
        return null;
      }

      return cacheItem.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération du cache ${key}:`, error);
      return null;
    }
  }

  /**
   * Supprimer une entrée du cache
   */
  static async remove(key: string): Promise<void> {
    await StorageService.removeItem(`cache:${key}`);
  }

  /**
   * Vérifier si une clé existe et est valide
   */
  static async has(key: string): Promise<boolean> {
    const data = await this.get(key);
    return data !== null;
  }

  /**
   * Nettoyer tout le cache
   */
  static async clear(): Promise<void> {
    try {
      const keys = await StorageService.getItem<string[]>('cache:keys') || [];
      await Promise.all(keys.map(key => this.remove(key)));
      await StorageService.removeItem('cache:keys');
    } catch (error) {
      console.error('Erreur lors du nettoyage du cache:', error);
    }
  }

  /**
   * Nettoyer le cache expiré
   */
  static async clearExpired(): Promise<void> {
    // Cette méthode pourrait être appelée périodiquement
    // pour nettoyer les entrées expirées
    try {
      const keys = await StorageService.getItem<string[]>('cache:keys') || [];
      for (const key of keys) {
        await this.get(key); // Cela supprimera automatiquement les entrées expirées
      }
    } catch (error) {
      console.error('Erreur lors du nettoyage du cache expiré:', error);
    }
  }
}

// Durées de cache prédéfinies (en millisecondes)
export const CACHE_DURATION = {
  SHORT: 1 * 60 * 1000,      // 1 minute
  MEDIUM: 5 * 60 * 1000,     // 5 minutes
  LONG: 15 * 60 * 1000,      // 15 minutes
  VERY_LONG: 60 * 60 * 1000, // 1 heure
} as const;

