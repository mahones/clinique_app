import { StatusBar } from 'expo-status-bar';
import { SQLiteProvider } from 'expo-sqlite';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { DATABASE_NAME, initDatabase } from './src/database/db';

export default function App() {
  return (
    <SafeAreaProvider>
      {/* SQLiteProvider ouvre la base et appelle initDatabase une seule fois */}
      <SQLiteProvider databaseName={DATABASE_NAME} onInit={initDatabase}>
        <AppNavigator />
        <StatusBar style="dark" />
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
