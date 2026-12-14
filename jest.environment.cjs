const FixedJSDOMEnvironment = require('jest-fixed-jsdom');

// En Node 24, fetch (de Node) rechaza el AbortSignal de jsdom que usa Apollo Client.
// Se usan los AbortController/AbortSignal nativos de Node dentro del entorno de pruebas.
class CustomEnvironment extends FixedJSDOMEnvironment {
  constructor(...args) {
    super(...args);
    this.global.AbortController = AbortController;
    this.global.AbortSignal = AbortSignal;
  }
}

module.exports = CustomEnvironment;
