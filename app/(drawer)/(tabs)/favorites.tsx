// Importar componentes para la pantalla de favoritos
import { productos } from '@/data/productos.data';
import { globalStyles } from '@/styles/estilos';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Pantalla que muestra los productos marcados como favoritos
const FavoritesScreen = () => {
  // Filtrar algunos productos como ejemplo de favoritos
  const favoritos = productos.slice(0, 2);

  return (
    // SafeAreaView excluyendo el borde inferior
    <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
      <View style={globalStyles.containerFavoritos}>
        {/* Título de la pantalla */}
        <Text style={globalStyles.textFavoritos}>Productos Favoritos</Text>
        
        {/* Lista de productos favoritos */}
        <FlatList
          data={favoritos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={globalStyles.productoItemContainer}>
              <Text style={globalStyles.productoTitulo}>{item.titulo}</Text>
              <Text style={{ marginVertical: 8, color: '#666', lineHeight: 20 }}>
                {item.descripcion.length > 100 
                  ? `${item.descripcion.substring(0, 100)}...` 
                  : item.descripcion
                }
              </Text>
              <View style={globalStyles.productoFooter}>
                <Text style={{ fontWeight: 'bold', color: '#E94560', fontSize: 16 }}>
                  ${item.precio}
                </Text>
              </View>
            </View>
          )}
          style={{ marginTop: 20 }}
          contentContainerStyle={{ paddingBottom: 30 }}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        />
      </View>
    </SafeAreaView>
  );
};

export default FavoritesScreen;