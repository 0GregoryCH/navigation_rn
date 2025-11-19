// Importar componentes para la pantalla de ajustes
import { globalStyles } from '@/styles/estilos';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Pantalla de configuración y ajustes de la aplicación
const SettingsScreen = () => {
  // Hook para navegación
  const router = useRouter();

  return (
    // SafeAreaView excluyendo el borde inferior
    <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
      <ScrollView 
        style={globalStyles.containerAjustes}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Título de la pantalla */}
        <Text style={globalStyles.textAjustes}>Ajustes</Text>
        
        {/* Sección de configuración de cuenta */}
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 30, marginBottom: 15, color: '#333' }}>
          Cuenta
        </Text>
        
        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => router.push('/(drawer)/user')}
        >
          <Text style={globalStyles.buttonText}>Editar Perfil</Text>
        </Pressable>

        {/* Sección de preferencias */}
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 30, marginBottom: 15, color: '#333' }}>
          Preferencias
        </Text>
        
        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => console.log('Notificaciones configuradas')}
        >
          <Text style={globalStyles.buttonText}>Configurar Notificaciones</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => console.log('Privacidad configurada')}
        >
          <Text style={globalStyles.buttonText}>Privacidad y Seguridad</Text>
        </Pressable>

        {/* Sección de información */}
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 30, marginBottom: 15, color: '#333' }}>
          Información
        </Text>
        
        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => console.log('Acerca de mostrado')}
        >
          <Text style={globalStyles.buttonText}>Acerca de la App</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            globalStyles.buttonBase,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => console.log('Ayuda mostrada')}
        >
          <Text style={globalStyles.buttonText}>Ayuda y Soporte</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;