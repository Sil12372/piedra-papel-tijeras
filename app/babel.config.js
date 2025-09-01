module.exports = {
  presets: [
    'module:metro-react-native-babel-preset', // Necesario para React Native
    '@babel/preset-env',                     // Transforma ES6+ a JS compatible
    '@babel/preset-react',                   // Soporte JSX
    '@babel/preset-flow'                     // Para anotaciones de tipo Flow
  ]
};

