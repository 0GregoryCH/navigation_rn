// Importar componentes y hooks para detalles del producto
import { productos } from '@/data/productos.data';
import { globalStyles } from '@/styles/estilos';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Pantalla que muestra los detalles específicos de un producto
const DetallesProductoScreen = () => {
  // Hook para obtener parámetros de la URL (id del producto)
  const { id } = useLocalSearchParams();
  
  // Buscar el producto en el array de productos
  const producto = productos.find(p => p.id === id);

  // Si no se encuentra el producto, mostrar mensaje
  if (!producto) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View style={globalStyles.detallesContainer}>
          <Text style={globalStyles.detallesTitulo}>Producto no encontrado</Text>
          <Text>El producto que buscas no está disponible.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* ScrollView para contenido desplazable */}
      <ScrollView style={globalStyles.detallesContainer}>
        {/* Título de la pantalla */}
        <Text style={globalStyles.detallesTitulo}>Detalles del Producto</Text>
        
        {/* Nombre del producto */}
        <Text style={globalStyles.detallesPropiedad}>
          {producto.titulo}
        </Text>
        
        {/* Descripción del producto */}
        <Text style={globalStyles.detallesDescripcion}>
          {producto.descripcion}
        </Text>
        
        {/* Precio del producto */}
        <Text style={globalStyles.detallesPrecio}>
          Precio: ${producto.precio}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetallesProductoScreen;