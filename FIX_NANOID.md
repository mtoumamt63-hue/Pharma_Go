# Fix pour le problème nanoid/non-secure

## Problème
L'erreur `nanoid/non-secure` se produit car `@react-navigation/core` essaie d'importer un module qui n'existe pas dans certaines versions de nanoid.

## Solution

### 1. Nettoyer le cache et réinstaller

```bash
# Arrêter le serveur Metro (Ctrl+C)

# Nettoyer le cache
npx expo start --clear

# Ou supprimer manuellement
rm -rf node_modules
rm -rf .expo
rm package-lock.json  # ou yarn.lock

# Réinstaller
npm install
```

### 2. Si le problème persiste, forcer la réinstallation de nanoid

```bash
npm install nanoid@^5.1.6 --force
```

### 3. Alternative : Utiliser yarn (si npm ne fonctionne pas)

```bash
# Installer yarn si nécessaire
npm install -g yarn

# Supprimer node_modules et lock file
rm -rf node_modules package-lock.json

# Installer avec yarn
yarn install
```

### 4. Si rien ne fonctionne, downgrade nanoid

Modifier `package.json` :
```json
"nanoid": "^4.0.2"
```

Puis :
```bash
npm install
```

## Notes
- Les warnings sur `use-latest-callback`, `merge-options`, et `tslib` sont normaux et n'empêchent pas l'application de fonctionner
- Le problème principal est avec `nanoid/non-secure` qui doit être résolu

