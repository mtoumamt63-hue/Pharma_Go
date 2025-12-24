import {
  validateEmail,
  validatePassword,
  validatePhone,
  validateRequired,
  validateLength,
  validatePrice,
  validateLogin,
  validateClientRegistration,
} from '@/utils/validation';

describe('Validation Utils', () => {
  describe('validateEmail', () => {
    it('devrait retourner null pour un email valide', () => {
      expect(validateEmail('test@example.com')).toBeNull();
    });

    it('devrait retourner une erreur pour un email invalide', () => {
      expect(validateEmail('invalid-email')).not.toBeNull();
      expect(validateEmail('test@')).not.toBeNull();
    });

    it('devrait retourner une erreur pour un email vide', () => {
      expect(validateEmail('')).not.toBeNull();
    });
  });

  describe('validatePassword', () => {
    it('devrait retourner null pour un mot de passe valide', () => {
      expect(validatePassword('Password123')).toBeNull();
    });

    it('devrait retourner une erreur pour un mot de passe trop court', () => {
      expect(validatePassword('short')).not.toBeNull();
    });

    it('devrait retourner une erreur pour un mot de passe sans majuscule', () => {
      expect(validatePassword('password123')).not.toBeNull();
    });
  });

  describe('validatePhone', () => {
    it('devrait retourner null pour un téléphone valide', () => {
      expect(validatePhone('0123456789')).toBeNull();
    });

    it('devrait retourner une erreur pour un téléphone invalide', () => {
      expect(validatePhone('123')).not.toBeNull();
    });
  });

  describe('validateRequired', () => {
    it('devrait retourner null pour une valeur non vide', () => {
      expect(validateRequired('test', 'Champ')).toBeNull();
    });

    it('devrait retourner une erreur pour une valeur vide', () => {
      expect(validateRequired('', 'Champ')).not.toBeNull();
      expect(validateRequired(null, 'Champ')).not.toBeNull();
    });
  });

  describe('validatePrice', () => {
    it('devrait retourner null pour un prix valide', () => {
      expect(validatePrice(10.5)).toBeNull();
      expect(validatePrice('10.5')).toBeNull();
    });

    it('devrait retourner une erreur pour un prix négatif', () => {
      expect(validatePrice(-10)).not.toBeNull();
    });
  });

  describe('validateLogin', () => {
    it('devrait valider un formulaire de connexion valide', () => {
      const result = validateLogin({
        email: 'test@example.com',
        password: 'password123',
      });
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    it('devrait rejeter un formulaire avec email invalide', () => {
      const result = validateLogin({
        email: 'invalid',
        password: 'password123',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.email).toBeDefined();
    });
  });

  describe('validateClientRegistration', () => {
    it('devrait valider une inscription valide', () => {
      const result = validateClientRegistration({
        email: 'test@example.com',
        password: 'Password123',
        confirmPassword: 'Password123',
        nom: 'Dupont',
        prenom: 'Jean',
      });
      expect(result.isValid).toBe(true);
    });

    it('devrait rejeter si les mots de passe ne correspondent pas', () => {
      const result = validateClientRegistration({
        email: 'test@example.com',
        password: 'Password123',
        confirmPassword: 'Different123',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.confirmPassword).toBeDefined();
    });
  });
});

