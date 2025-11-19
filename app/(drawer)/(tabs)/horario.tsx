// Importar componentes para la pantalla de horario
import { globalStyles } from '@/styles/estilos';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Pantalla que muestra el horario del usuario
const HorarioScreen = () => {
  return (
    // SafeAreaView excluyendo el borde inferior
    <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
      <ScrollView 
        style={globalStyles.containerHorario}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Título principal */}
        <Text style={globalStyles.textHorario}>Mi Horario</Text>
        
        {/* Subtítulo */}
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' }}>
          Horario de Clases
        </Text>
        
        {/* Descripción del horario */}
        <Text style={{ fontSize: 16, color: '#666', lineHeight: 22, marginBottom: 20 }}>
          Aquí se mostrarán tus horarios y eventos programados. Podrás ver tus clases, 
          reuniones y actividades organizadas por día y hora.
        </Text>
        
        {/* Ejemplo de horario */}
        <View style={{ 
          marginTop: 10, 
          padding: 15, 
          backgroundColor: '#E8F4FD', 
          borderRadius: 8,
          borderLeftWidth: 4,
          borderLeftColor: '#2196F3'
        }}>
          <Text style={{ fontWeight: 'bold', marginBottom: 5, color: '#2196F3' }}>
            Lunes 10:00 - 12:00
          </Text>
          <Text style={{ color: '#333' }}>Matemáticas Avanzadas</Text>
          <Text style={{ fontSize: 12, color: '#666', marginTop: 4 }}>Aula 301 - Prof. García</Text>
        </View>
        
        <View style={{ 
          marginTop: 10, 
          padding: 15, 
          backgroundColor: '#F0F8FF', 
          borderRadius: 8,
          borderLeftWidth: 4,
          borderLeftColor: '#FF9800'
        }}>
          <Text style={{ fontWeight: 'bold', marginBottom: 5, color: '#FF9800' }}>
            Miércoles 14:00 - 16:00
          </Text>
          <Text style={{ color: '#333' }}>Programación Móvil</Text>
          <Text style={{ fontSize: 12, color: '#666', marginTop: 4 }}>Lab. Computación - Prof. Rodríguez</Text>
        </View>

        <View style={{ 
          marginTop: 10, 
          padding: 15, 
          backgroundColor: '#F3E5F5', 
          borderRadius: 8,
          borderLeftWidth: 4,
          borderLeftColor: '#9C27B0'
        }}>
          <Text style={{ fontWeight: 'bold', marginBottom: 5, color: '#9C27B0' }}>
            Viernes 09:00 - 11:00
          </Text>
          <Text style={{ color: '#333' }}>Diseño de Interfaces</Text>
          <Text style={{ fontSize: 12, color: '#666', marginTop: 4 }}>Aula 205 - Prof. Martínez</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HorarioScreen;