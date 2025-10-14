const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Configuration pour résoudre les problèmes de modules
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Ignorer les fichiers problématiques
config.resolver.blockList = [
  /InternalBytecode\.js$/,
];

// Configuration des extensions
config.resolver.sourceExts = ['js', 'jsx', 'json', 'ts', 'tsx'];

// Configuration pour les alias
config.resolver.alias = {
  '@': __dirname,
};

// Configuration du transformer
config.transformer.minifierConfig = {
  keep_fnames: true,
  mangle: {
    keep_fnames: true,
  },
};

module.exports = config;