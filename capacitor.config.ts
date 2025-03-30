import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.txatx.lift',
  appName: 'Lift',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
