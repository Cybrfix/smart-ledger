import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cybrfix.smartledger',
  appName: 'Smart Ledger',
  webDir: 'www',
  backgroundColor: '#f5f8fc',
  android: {
    // Capacitor serves the bundled www/ over https://localhost — required so
    // Firebase Auth / Firestore and the service worker work like on the web.
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
  plugins: {
    FirebaseAuthentication: {
      // REQUIRED: without this the native Google handler is never created
      // and signInWithGoogle() crashes with a NullPointerException.
      providers: ['google.com'],
    },
  },
};

export default config;
