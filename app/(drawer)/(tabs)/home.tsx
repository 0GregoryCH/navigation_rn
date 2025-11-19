// Importar componentes de React Native y navegación
import { globalStyles } from '@/styles/estilos';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Pantalla principal de la aplicación con navegación a otras secciones
const HomeScreen = () => {
  // Hook de router para navegación programática
  const router = useRouter();

  return (
    // SafeAreaView con edges específicos para evitar áreas inseguras
    <SafeAreaView 
      style={{ flex: 1 }}
      edges={['top', 'left', 'right']} // Excluir 'bottom' para evitar conflicto con tab bar
    >
      <ScrollView 
        style={globalStyles.containerHome}
        contentContainerStyle={{ paddingBottom: 30 }} // Padding extra en el contenido
      >
        {/* Título de bienvenida */}
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 20, textAlign: 'center' }}>
          ¡Bienvenido!
        </Text>
        
        {/* Descripción de la aplicación */}
        <Text style={{ fontSize: 16, color: '#666', marginBottom: 30, lineHeight: 22, textAlign: 'center' }}>
          Navega entre las secciones principales de la aplicación para explorar productos, 
          gestionar tu perfil y organizar tu horario.
        </Text>

        {/* Sección de navegación rápida */}
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 15 }}>
          Navegación Rápida
        </Text>

        {/* Botón para ir a Productos */}
        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => router.push('/(drawer)/(tabs)/(stack)/productos')}
        >
          <Text style={globalStyles.buttonText}>Ver Productos</Text>
        </Pressable>

        {/* Botón para ir a Perfil */}
        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => router.push('/(drawer)/user')}
        >
          <Text style={globalStyles.buttonText}>Mi Perfil</Text>
        </Pressable>

        {/* Botón para ir a Ajustes */}
        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => router.push('/(drawer)/(tabs)/(stack)/settings')}
        >
          <Text style={globalStyles.buttonText}>Ajustes</Text>
        </Pressable>

        {/* Botón para ir a Favoritos */}
        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => router.push('/(drawer)/(tabs)/favorites')}
        >
          <Text style={globalStyles.buttonText}>Favoritos</Text>
        </Pressable>

        {/* Botón para ir a Horario */}
        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => router.push('/(drawer)/(tabs)/horario')}
        >
          <Text style={globalStyles.buttonText}>Mi Horario</Text>
        </Pressable>

        {/* Instrucción para abrir el menú lateral */}
        <Text style={{ 
          marginTop: 30, 
          fontSize: 14, 
          color: '#666', 
          textAlign: 'center',
          fontStyle: 'italic'
        }}>
          Desliza desde el borde izquierdo o toca el menú para abrir el panel de navegación
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;