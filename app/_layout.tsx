// Importar dependencias para el layout raíz
import { Stack } from 'expo-router';

// Layout principal que envuelve toda la aplicación
const RootLayout = () => {
  return (
    // Stack.Navigator por defecto sin header
    <Stack screenOptions={{ headerShown: false }}>
      {/* Pantalla del drawer como pantalla inicial */}
      <Stack.Screen name="(drawer)" />
    </Stack>
  );
};

export default RootLayout;