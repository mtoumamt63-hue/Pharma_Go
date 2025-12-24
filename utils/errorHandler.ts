/**
 * Gestionnaire d'erreurs centralisé
 * Fournit des méthodes pour gérer et formater les erreurs de manière cohérente
 */

export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: Date;
}

export class ErrorHandler {
  /**
   * Créer une erreur formatée
   */
  static createError(code: string, message: string, details?: any): AppError {
    return {
      code,
      message,
      details,
      timestamp: new Date(),
    };
  }

  /**
   * Gérer une erreur API
   */
  static handleApiError(error: any): AppError {
    if (error.response) {
      // Erreur avec réponse du serveur
      const { status, data } = error.response;
      return this.createError(
        `API_${status}`,
        data?.message || `Erreur serveur (${status})`,
        data
      );
    } else if (error.request) {
      // Requête envoyée mais pas de réponse
      return this.createError(
        'NETWORK_ERROR',
        'Impossible de contacter le serveur. Vérifiez votre connexion internet.',
        error.request
      );
    } else {
      // Erreur lors de la configuration de la requête
      return this.createError(
        'REQUEST_ERROR',
        error.message || 'Une erreur est survenue',
        error
      );
    }
  }

  /**
   * Gérer une erreur de validation
   */
  static handleValidationError(field: string, message: string): AppError {
    return this.createError(
      'VALIDATION_ERROR',
      message,
      { field }
    );
  }

  /**
   * Gérer une erreur d'authentification
   */
  static handleAuthError(message: string = 'Erreur d\'authentification'): AppError {
    return this.createError(
      'AUTH_ERROR',
      message
    );
  }

  /**
   * Obtenir un message utilisateur-friendly
   */
  static getUserMessage(error: AppError | Error | string): string {
    if (typeof error === 'string') {
      return error;
    }

    if (error instanceof Error) {
      return error.message;
    }

    // Messages personnalisés selon le code d'erreur
    const errorMessages: Record<string, string> = {
      'NETWORK_ERROR': 'Problème de connexion. Vérifiez votre internet.',
      'AUTH_ERROR': 'Erreur d\'authentification. Veuillez vous reconnecter.',
      'VALIDATION_ERROR': 'Veuillez vérifier les informations saisies.',
      'API_404': 'Ressource introuvable.',
      'API_500': 'Erreur serveur. Veuillez réessayer plus tard.',
      'API_401': 'Session expirée. Veuillez vous reconnecter.',
      'API_403': 'Accès refusé.',
    };

    return errorMessages[error.code] || error.message || 'Une erreur est survenue';
  }

  /**
   * Logger une erreur (pour analytics ou debugging)
   */
  static logError(error: AppError, context?: string): void {
    console.error(`[${context || 'App'}] Error:`, {
      code: error.code,
      message: error.message,
      details: error.details,
      timestamp: error.timestamp,
    });

    // Ici, vous pourriez envoyer l'erreur à un service d'analytics
    // Ex: Sentry, Firebase Crashlytics, etc.
  }
}

/**
 * Hook pour gérer les erreurs dans les composants
 */
export function useErrorHandler() {
  const handleError = (error: any, context?: string): string => {
    const appError = ErrorHandler.handleApiError(error);
    ErrorHandler.logError(appError, context);
    return ErrorHandler.getUserMessage(appError);
  };

  return { handleError };
}

