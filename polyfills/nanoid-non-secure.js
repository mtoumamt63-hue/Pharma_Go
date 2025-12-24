/**
 * Polyfill pour nanoid/non-secure
 * Compatible avec nanoid v5.x
 * Dans nanoid v5, non-secure n'existe plus, on utilise nanoid normal
 */

const nanoidModule = require('nanoid');

// Exporter nanoid comme fonction par défaut
const nanoid = nanoidModule.nanoid || nanoidModule;

// Exporter toutes les fonctions nécessaires
module.exports = nanoid;
module.exports.nanoid = nanoid;
module.exports.customAlphabet = nanoidModule.customAlphabet;
module.exports.customRandom = nanoidModule.customRandom;

