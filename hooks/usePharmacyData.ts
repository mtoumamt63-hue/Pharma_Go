import { useState, useEffect, useCallback, useMemo } from 'react';
import { apiService } from '@/services/api';
import { CacheService, CACHE_DURATION } from '@/utils/cache';
import { ErrorHandler } from '@/utils/errorHandler';

interface Pharmacy {
  id: number;
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
  latitude: number;
  longitude: number;
  note_moyenne: number;
  statut: string;
}

interface UsePharmacyDataReturn {
  pharmacy: Pharmacy | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

/**
 * Hook pour gérer les données d'une pharmacie
 * Inclut le cache et la gestion d'erreurs
 */
export function usePharmacyData(pharmacyId?: number): UsePharmacyDataReturn {
  const [pharmacy, setPharmacy] = useState<Pharmacy | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPharmacy = useCallback(async () => {
    if (!pharmacyId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Vérifier le cache d'abord
      const cacheKey = `pharmacy:${pharmacyId}`;
      const cached = await CacheService.get<Pharmacy>(cacheKey);

      if (cached) {
        setPharmacy(cached);
        setLoading(false);
        return;
      }

      // Charger depuis l'API
      const response = await apiService.getPharmacyProfile();
      
      if (response.success && response.data) {
        const pharmacyData = response.data as Pharmacy;
        setPharmacy(pharmacyData);
        
        // Mettre en cache
        await CacheService.set(cacheKey, pharmacyData, CACHE_DURATION.MEDIUM);
      }
    } catch (err) {
      const errorMessage = ErrorHandler.getUserMessage(ErrorHandler.handleApiError(err));
      setError(errorMessage);
      ErrorHandler.logError(ErrorHandler.handleApiError(err), 'usePharmacyData');
    } finally {
      setLoading(false);
    }
  }, [pharmacyId]);

  useEffect(() => {
    loadPharmacy();
  }, [loadPharmacy]);

  const refresh = useCallback(async () => {
    if (pharmacyId) {
      await CacheService.remove(`pharmacy:${pharmacyId}`);
      await loadPharmacy();
    }
  }, [pharmacyId, loadPharmacy]);

  return useMemo(() => ({
    pharmacy,
    loading,
    error,
    refresh,
  }), [pharmacy, loading, error, refresh]);
}

