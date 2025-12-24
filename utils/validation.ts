/**
 * Utilitaires de validation de formulaires
 * Fournit des fonctions de validation réutilisables
 */

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

/**
 * Valider un email
 */
export function validateEmail(email: string): string | null {
  if (!email) {
    return 'L\'email est requis';
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Format d\'email invalide';
  }
  
  return null;
}

/**
 * Valider un mot de passe
 */
export function validatePassword(password: string, minLength: number = 8): string | null {
  if (!password) {
    return 'Le mot de passe est requis';
  }
  
  if (password.length < minLength) {
    return `Le mot de passe doit contenir au moins ${minLength} caractères`;
  }
  
  // Optionnel: vérifier la complexité
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  
  if (!hasUpperCase || !hasLowerCase || !hasNumber) {
    return 'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre';
  }
  
  return null;
}

/**
 * Valider un numéro de téléphone français
 */
export function validatePhone(phone: string): string | null {
  if (!phone) {
    return 'Le numéro de téléphone est requis';
  }
  
  // Format français: 10 chiffres, peut commencer par 0
  const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
  const cleanPhone = phone.replace(/\s/g, '');
  
  if (!phoneRegex.test(cleanPhone) && cleanPhone.length !== 10) {
    return 'Format de téléphone invalide';
  }
  
  return null;
}

/**
 * Valider un champ requis
 */
export function validateRequired(value: string | number | null | undefined, fieldName: string): string | null {
  if (value === null || value === undefined || value === '') {
    return `${fieldName} est requis`;
  }
  return null;
}

/**
 * Valider une longueur de texte
 */
export function validateLength(value: string, min: number, max: number, fieldName: string): string | null {
  if (value.length < min) {
    return `${fieldName} doit contenir au moins ${min} caractères`;
  }
  if (value.length > max) {
    return `${fieldName} doit contenir au plus ${max} caractères`;
  }
  return null;
}

/**
 * Valider un prix
 */
export function validatePrice(price: number | string): string | null {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  
  if (isNaN(numPrice)) {
    return 'Le prix doit être un nombre valide';
  }
  
  if (numPrice < 0) {
    return 'Le prix ne peut pas être négatif';
  }
  
  return null;
}

/**
 * Valider un formulaire d'inscription client
 */
export function validateClientRegistration(data: {
  email: string;
  password: string;
  confirmPassword: string;
  nom?: string;
  prenom?: string;
  telephone?: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  // Email
  const emailError = validateEmail(data.email);
  if (emailError) errors.email = emailError;

  // Mot de passe
  const passwordError = validatePassword(data.password);
  if (passwordError) errors.password = passwordError;

  // Confirmation mot de passe
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Les mots de passe ne correspondent pas';
  }

  // Téléphone (optionnel mais si fourni, doit être valide)
  if (data.telephone) {
    const phoneError = validatePhone(data.telephone);
    if (phoneError) errors.telephone = phoneError;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Valider un formulaire d'inscription pharmacie
 */
export function validatePharmacyRegistration(data: {
  email: string;
  password: string;
  nom: string;
  adresse: string;
  telephone: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  // Email
  const emailError = validateEmail(data.email);
  if (emailError) errors.email = emailError;

  // Mot de passe
  const passwordError = validatePassword(data.password);
  if (passwordError) errors.password = passwordError;

  // Nom
  const nomError = validateRequired(data.nom, 'Le nom');
  if (nomError) errors.nom = nomError;

  // Adresse
  const adresseError = validateRequired(data.adresse, 'L\'adresse');
  if (adresseError) errors.adresse = adresseError;

  // Téléphone
  const phoneError = validatePhone(data.telephone);
  if (phoneError) errors.telephone = phoneError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Valider un formulaire de connexion
 */
export function validateLogin(data: { email: string; password: string }): ValidationResult {
  const errors: Record<string, string> = {};

  const emailError = validateEmail(data.email);
  if (emailError) errors.email = emailError;

  if (!data.password) {
    errors.password = 'Le mot de passe est requis';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

