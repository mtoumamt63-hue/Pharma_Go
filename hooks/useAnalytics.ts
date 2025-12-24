import { useEffect } from 'react';
import { usePathname } from 'expo-router';
import { analytics, AnalyticsEvent } from '@/utils/analytics';

/**
 * Hook pour tracker automatiquement les vues d'écran
 */
export function useAnalytics(screenName?: string) {
  const pathname = usePathname();

  useEffect(() => {
    const screen = screenName || pathname || 'unknown';
    analytics.logScreenView(screen);
  }, [pathname, screenName]);
}

/**
 * Hook pour logger des événements analytics
 */
export function useTrackEvent() {
  return {
    track: (event: AnalyticsEvent, properties?: Record<string, any>) => {
      analytics.logEvent(event, properties);
    },
  };
}

