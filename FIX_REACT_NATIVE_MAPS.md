# Fix pour react-native-maps sur le web

## ✅ Corrections appliquées

1. **Stub créé** : `polyfills/react-native-maps-stub.js` - Remplace react-native-maps sur le web
2. **Configuration Metro** : `metro.config.js` - Résout automatiquement vers le stub sur le web
3. **PlatformMap mis à jour** : Utilise le stub automatiquement sur le web

## 🔧 Étapes pour appliquer le fix

### 1. Arrêter le serveur Metro
Appuyez sur `Ctrl+C` dans le terminal où Metro tourne.

### 2. Nettoyer complètement le cache

```powershell
# Supprimer tous les caches
Remove-Item -Recurse -Force .expo -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules\.cache -ErrorAction SilentlyContinue

# Redémarrer avec cache clear
npx expo start --clear
```

### 3. Si ça ne fonctionne pas, réinitialiser Metro

```powershell
# Arrêter le serveur

# Supprimer le cache Metro
Remove-Item -Recurse -Force $env:TEMP\metro-* -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force $env:TEMP\haste-map-* -ErrorAction SilentlyContinue

# Redémarrer
npx expo start --clear
```

## 📝 Comment ça fonctionne

1. **Sur le web** : Metro config remplace automatiquement `react-native-maps` par le stub
2. **Sur mobile** : `react-native-maps` fonctionne normalement
3. **PlatformMap** : Détecte automatiquement la plateforme et affiche un placeholder sur le web

## 🚀 Test

Après avoir nettoyé le cache :

```powershell
npx expo start --clear
```

Puis ouvrez l'application dans le navigateur (appuyez sur `w` ou allez sur http://localhost:8081).

L'application devrait maintenant compiler sans erreur `react-native-maps` sur le web.

## ⚠️ Notes

- Sur le web, vous verrez un placeholder à la place des cartes (c'est normal)
- Sur mobile (iOS/Android), les cartes fonctionnent normalement
- Le stub est automatiquement utilisé par Metro, pas besoin de modifier le code

