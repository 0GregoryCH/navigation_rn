// Importar componentes para tab navigation
import { COLORS } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native'; // Importar Platform para detectar el SO

// Definir interfaz para los parámetros del icono del tab
interface TabIconProps {
  color: string;  // Color del icono
  size: number;   // Tamaño del icono
  focused: boolean; // Indica si el tab está enfocado
}

// Calcular padding seguro según la plataforma
const getSafeBottomPadding = () => {
  if (Platform.OS === 'ios') {
    return 30; // Más espacio para iPhone con Home Indicator
  } else if (Platform.OS === 'android') {
    return 50; // Espacio para botones de navegación de Android
  }
  return 55; // Valor por defecto
};

// Componente de layout que implementa la navegación por tabs
const TabsLayout = () => {
  const safeBottomPadding = getSafeBottomPadding();

  return (
    // Configurar el Tab Navigator
    <Tabs
      screenOptions={{
        // Color cuando el tab está activo
        tabBarActiveTintColor: COLORS.secundario200,
        // Color cuando el tab está inactivo
        tabBarInactiveTintColor: COLORS.textoOscuro,
        // Estilo de la barra de tabs con padding seguro
        tabBarStyle: {
          backgroundColor: COLORS.terciario,
          borderTopWidth: 1,
          borderTopColor: '#E5E5E5',
          height: 60 + safeBottomPadding, // Altura aumentada
          paddingBottom: safeBottomPadding, // Padding inferior seguro
          paddingTop: 8,
        },
        // Estilo de las etiquetas de los tabs
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginBottom: 4, // Espacio extra entre icono y texto
        },
        // Estilo del header
        headerStyle: {
          backgroundColor: COLORS.primario,
        },
        // Color del texto del header
        headerTintColor: COLORS.terciario,
        // Estilo del icono del tab
        tabBarIconStyle: {
          marginTop: 4, // Espacio extra arriba del icono
        },
      }}
    >
      {/* Tab de Inicio */}
      <Tabs.Screen
        name="home"
        options={{
          // Título en el tab
          title: "Inicio",
          // Icono del tab con tipos definidos
          tabBarIcon: ({ color, size, focused }: TabIconProps) => (
            <Ionicons 
              name={focused ? "home" : "home-outline"} 
              size={size} 
              color={color} 
            />
          ),
          // Ocultar header porque ya lo maneja el drawer
          headerShown: false,
        }}
      />
      
      {/* Tab de Favoritos */}
      <Tabs.Screen
        name="favorites"
        options={{
          title: "Favoritos",
          // Icono del tab con tipos definidos
          tabBarIcon: ({ color, size, focused }: TabIconProps) => (
            <Ionicons 
              name={focused ? "heart" : "heart-outline"} 
              size={size} 
              color={color} 
            />
          ),
          headerShown: false,
        }}
      />
      
      {/* Tab de Horario */}
      <Tabs.Screen
        name="horario"
        options={{
          title: "Horario",
          // Icono del tab con tipos definidos
          tabBarIcon: ({ color, size, focused }: TabIconProps) => (
            <Ionicons 
              name={focused ? "calendar" : "calendar-outline"} 
              size={size} 
              color={color} 
            />
          ),
          headerShown: false,
        }}
      />
      
      {/* Grupo de tabs anidados para stack navigation */}
      <Tabs.Screen
        name="(stack)"
        options={{
          // Ocultar este tab de la barra inferior
          href: null,
          headerShown: false,
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;