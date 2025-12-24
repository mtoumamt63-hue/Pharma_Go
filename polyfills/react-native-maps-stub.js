/**
 * Stub pour react-native-maps sur le web
 * Ce fichier remplace react-native-maps quand on compile pour le web
 */

// Composants vides pour compatibilité
function MapViewStub() {
  return null;
}

function MarkerStub() {
  return null;
}

function PolylineStub() {
  return null;
}

// Export par défaut (comme react-native-maps)
module.exports = MapViewStub;
module.exports.default = MapViewStub;
module.exports.MapView = MapViewStub;
module.exports.Marker = MarkerStub;
module.exports.Polyline = PolylineStub;

// Constantes pour compatibilité
module.exports.PROVIDER_GOOGLE = 'google';
module.exports.PROVIDER_DEFAULT = 'default';

// Support ES modules aussi
if (typeof exports !== 'undefined') {
  exports.default = MapViewStub;
  exports.MapView = MapViewStub;
  exports.Marker = MarkerStub;
  exports.Polyline = PolylineStub;
  exports.PROVIDER_GOOGLE = 'google';
  exports.PROVIDER_DEFAULT = 'default';
}

