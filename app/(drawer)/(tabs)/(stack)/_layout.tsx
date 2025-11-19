// Importar componentes para stack navigation
import { COLORS } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';

// Componente de layout que implementa navegación tipo stack (pila)
const StackLayout = () => {
  // Hook para navegación
  const router = useRouter();

  return (
    // Configurar Stack Navigator
    <Stack
      screenOptions={{
        // Estilo del header
        headerStyle: {
          backgroundColor: COLORS.primario,
        },
        // Color del texto del header
        headerTintColor: COLORS.terciario,
        // Estilo del título del header
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        // Botón de retroceso personalizado
        headerLeft: () => (
          <TouchableOpacity 
            onPress={() => router.back()}
            style={{ marginLeft: 15 }}
            // Propiedad accesibilidad para mejor UX
            accessibilityLabel="Volver atrás"
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.terciario} />
          </TouchableOpacity>
        ),
      }}
    >
      {/* Pantalla de productos en el stack */}
      <Stack.Screen 
        name="productos" 
        options={{ 
          title: "Productos",
          // Ocultar botón de retroceso en esta pantalla (es la raíz del stack)
          headerLeft: () => null,
        }} 
      />
      
      {/* Pantalla de detalles de producto con parámetro dinámico */}
      <Stack.Screen 
        name="productos/[id]" 
        options={{ 
          title: "Detalles del Producto",
        }} 
      />
      
      {/* Pantalla de ajustes en el stack */}
      <Stack.Screen 
        name="settings" 
        options={{ 
          title: "Ajustes",
          // Ocultar botón de retroceso en esta pantalla (es la raíz del stack)
          headerLeft: () => null,
        }} 
      />
    </Stack>
  );
};

export default StackLayout;