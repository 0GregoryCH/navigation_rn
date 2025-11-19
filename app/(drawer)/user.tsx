// Importar componentes de React Native y estilos
import { globalStyles } from '@/styles/estilos';
import { Text, View } from 'react-native';

// Pantalla de perfil de usuario accesible desde el drawer
const UserScreen = () => {
  return (
    // Contenedor principal con estilos globales
    <View style={globalStyles.containerPerfil}>
      {/* Título de la pantalla */}
      <Text style={globalStyles.textPerfil}>Perfil de Usuario</Text>
      {/* Información adicional del usuario */}
      <Text style={{ marginTop: 20, fontSize: 16 }}>
        Aquí puedes gestionar tu perfil de usuario, preferencias y configuración personal.
      </Text>
    </View>
  );
};

export default UserScreen;