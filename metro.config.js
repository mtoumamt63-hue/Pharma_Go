const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Configuration pour résoudre les problèmes de modules
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Ignorer les fichiers problématiques
config.resolver.blockList = [
  /InternalBytecode\.js$/,
];

// Configuration des extensions
config.resolver.sourceExts = ['js', 'jsx', 'json', 'ts', 'tsx', 'cjs', 'mjs'];

// Configuration pour les alias
config.resolver.alias = {
  '@': __dirname,
  // Sur le web, remplacer react-native-maps par un stub
  ...(process.env.EXPO_PUBLIC_PLATFORM === 'web' && {
    'react-native-maps': require.resolve('./polyfills/react-native-maps-stub.js'),
  }),
};

// Résolution personnalisée pour certains modules
const originalResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Gérer le cas spécifique de nanoid/non-secure
  if (moduleName === 'nanoid/non-secure') {
    // Utiliser notre polyfill
    const path = require.resolve('./polyfills/nanoid-non-secure.js');
    return {
      filePath: path,
      type: 'sourceFile',
    };
  }
  
  // Sur le web, remplacer react-native-maps par un stub
  if (platform === 'web' && moduleName === 'react-native-maps') {
    const path = require.resolve('./polyfills/react-native-maps-stub.js');
    return {
      filePath: path,
      type: 'sourceFile',
    };
  }
  
  // Résolution par défaut
  if (originalResolveRequest) {
    return originalResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

// Configuration du transformer
config.transformer.minifierConfig = {
  keep_fnames: true,
  mangle: {
    keep_fnames: true,
  },
};

module.exports = config;