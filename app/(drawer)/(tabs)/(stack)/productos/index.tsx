// Importar componentes para la lista de productos
import { productos } from '@/data/productos.data';
import { globalStyles } from '@/styles/estilos';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Pantalla que muestra la lista de productos disponibles
const ProductosScreen = () => {
  // Hook para navegación entre pantallas
  const router = useRouter();

  return (
    // SafeAreaView para contenido seguro excluyendo el borde inferior
    <SafeAreaView 
      style={{ flex: 1 }} 
      edges={['top', 'left', 'right']} // Excluir 'bottom' para evitar conflicto con tab bar
    >
      {/* Contenedor principal con estilos globales y padding seguro */}
      <View style={globalStyles.screenContainer}>
        {/* Lista flat de productos con optimización de rendimiento */}
        <FlatList
          data={productos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={globalStyles.productoItemContainer}>
              {/* Título del producto */}
              <Text style={globalStyles.productoTitulo}>{item.titulo}</Text>
              
              {/* Descripción del producto (limitada a 100 caracteres) */}
              <Text style={{ marginVertical: 8, color: '#666', lineHeight: 20 }}>
                {item.descripcion.length > 100 
                  ? `${item.descripcion.substring(0, 100)}...` 
                  : item.descripcion
                }
              </Text>
              
              {/* Pie del item con precio y botón de detalles */}
              <View style={globalStyles.productoFooter}>
                {/* Precio del producto */}
                <Text style={{ fontWeight: 'bold', color: '#E94560', fontSize: 16 }}>
                  ${item.precio}
                </Text>
                
                {/* Botón para ver detalles del producto */}
                <Pressable
                  onPress={() => router.push(`/(drawer)/(tabs)/(stack)/productos/${item.id}`)}
                  style={({ pressed }) => [
                    { paddingHorizontal: 12, paddingVertical: 6 },
                    pressed && { opacity: 0.7 }
                  ]}
                >
                  <Text style={globalStyles.productoLink}>
                    Ver detalles
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
          // Espacio al final de la lista para evitar choque con tab bar
          contentContainerStyle={{ 
            paddingBottom: 30 // Espacio extra al final de la lista
          }}
          // Mostrar indicador de scroll solo cuando sea necesario
          showsVerticalScrollIndicator={true}
          // Espacio entre items de la lista
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        />
      </View>
    </SafeAreaView>
  );
};

export default ProductosScreen;