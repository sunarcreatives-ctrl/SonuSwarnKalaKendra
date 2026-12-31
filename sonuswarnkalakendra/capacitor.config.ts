import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'in.sonuswarnkalakendra.admin',
  appName: 'Sonu Swarn Admin',
  webDir: 'dist',
  server: {
    url: 'https://www.sonuswarnkalakendra.in/admin',
    cleartext: false,
    androidScheme: 'https',
  },
};

export default config;
