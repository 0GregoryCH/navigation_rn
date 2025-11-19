// Importar componentes para el drawer navigation
import { COLORS } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';

/*
# Instalar el paquete de drawer navigation
npx expo install @react-navigation/drawer
# Instalar tipos TypeScript para React Navigation (si es necesario)
npm install --save-dev @types/react-navigation__drawer
*/
// Importar tipos de React Native para los parámetros
//import { DrawerNavigationOptions } from '@react-navigation/drawer';

// Definir interfaz para los parámetros del icono del drawer
interface DrawerIconProps {
  color: string;  // Color del icono (string hexadecimal o nombre de color)
  size: number;   // Tamaño del icono en pixels
  focused?: boolean; // Indica si el item está enfocado (opcional)
}

// Componente de layout que implementa el menú hamburguesa
const DrawerLayout = () => {
  return (
    // Configurar el Drawer Navigator con opciones personalizadas
    <Drawer
      screenOptions={{
        // Color de fondo del header
        headerStyle: {
          backgroundColor: COLORS.primario,
        },
        // Color del texto del header
        headerTintColor: COLORS.terciario,
        // Color del texto activo en el drawer
        drawerActiveTintColor: COLORS.secundario200,
        // Color del texto inactivo en el drawer
        drawerInactiveTintColor: COLORS.textoOscuro,
        // Estilo de las etiquetas del drawer
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: '500',
        },
        // Estilo del contenido del drawer
        drawerContentStyle: {
          backgroundColor: COLORS.fondoClaro,
        },
        // Estilo de cada item del drawer
        drawerItemStyle: {
          borderRadius: 8,
          marginHorizontal: 8,
          marginVertical: 2,
        },
      }}
    >
      {/* Pantalla de Inicio en el drawer */}
      <Drawer.Screen
        name="(tabs)" // Grupo de tabs anidado
        options={{
          // Título que aparece en el drawer
          drawerLabel: "Inicio",
          // Título que aparece en el header
          headerTitle: "Inicio",
          // Icono en el drawer con tipos definidos
          drawerIcon: ({ color, size }: DrawerIconProps) => (
            <Ionicons 
              name="home-outline" 
              size={size} 
              color={color} 
            />
          ),
        }}
      />
      
      {/* Pantalla de Perfil de Usuario en el drawer */}
      <Drawer.Screen
        name="user"
        options={{
          drawerLabel: "Perfil de Usuario",
          headerTitle: "Perfil",
          // Icono en el drawer con tipos definidos
          drawerIcon: ({ color, size }: DrawerIconProps) => (
            <Ionicons 
              name="person-outline" 
              size={size} 
              color={color} 
            />
          ),
        }}
      />
    </Drawer>
  );
};

export default DrawerLayout;