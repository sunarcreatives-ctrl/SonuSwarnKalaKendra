import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'in.sonuswarnkalakendra.admin',
  appName: 'Sonu Swarn Admin',
  // Bundle the built app inside the APK. Do not depend on a remote URL:
  // the admin shell must be able to launch without an internet connection.
  webDir: 'dist',
  androidScheme: 'https',
};

export default config;
