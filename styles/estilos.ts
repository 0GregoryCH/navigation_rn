// Importar colores y StyleSheet de React Native
import { COLORS } from "@/constants/colors";
import { Platform, StyleSheet } from "react-native";

// Calcular padding seguro para diferentes dispositivos
const getSafeAreaPadding = () => {
  if (Platform.OS === 'ios') {
    return 34; // iPhone con Home Indicator
  } else if (Platform.OS === 'android') {
    return 25; // Android con botones de navegación
  }
  return 20;
};

const SAFE_BOTTOM = getSafeAreaPadding();

// Objeto de estilos globales reutilizables en toda la aplicación
export const globalStyles = StyleSheet.create({
    // ========== LAYOUT PRINCIPAL ==========
    
    // Contenedor principal de la pantalla de inicio
    containerHome: {
        flex: 1,
        padding: 16,
        backgroundColor: COLORS.fondoClaro,
    },
    
    // Contenedor para pantallas principales con padding seguro
    screenContainer: {
        flex: 1,
        padding: 16,
        backgroundColor: COLORS.fondoClaro,
        paddingBottom: SAFE_BOTTOM + 16, // Padding extra en la parte inferior
    },
    
    // Contenedor para lista de productos con espacio para tab bar
    listContainer: {
        flex: 1,
        paddingBottom: SAFE_BOTTOM + 20, // Espacio extra para evitar choque
    },
    
    // ========== BOTONES ==========
    
    // Estilo base para botones en toda la app
    buttonBase: {
        padding: 12, 
        borderRadius: 6, 
        backgroundColor: COLORS.secundario200,
        marginTop: 16,
        marginHorizontal: 8,
    },
    
    // Texto para botones
    buttonText: {
        color: COLORS.terciario,
        fontSize: 18, 
        fontWeight: 'bold', 
        textAlign: 'center',
    },
    
    // ========== PANTALLA DE AJUSTES ==========
    
    // Contenedor para pantalla de ajustes con padding seguro
    containerAjustes: {
        flex: 1,
        padding: 20, 
        backgroundColor: COLORS.fondoClaro,
        paddingBottom: SAFE_BOTTOM + 20,
    },
    
    // Texto grande para títulos en ajustes
    textAjustes: {
        fontSize: 30, 
        color: COLORS.colortext, 
        fontWeight: 'bold',
    },
    
    // ========== PRODUCTOS ==========
    
    // Item individual de producto en la lista
    productoItemContainer: {
        margin: 8, 
        borderWidth: 2, 
        borderColor: '#9CA3AF', 
        borderRadius: 6, 
        padding: 16, 
        backgroundColor: COLORS.terciario,
    },
    
    // Título del producto
    productoTitulo: {
        fontSize: 18, 
        fontWeight: 'bold', 
        color: COLORS.textoOscuro,
    },
    
    // Pie del item de producto (precio y botón)
    productoFooter: {
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginTop: 8,
        alignItems: 'center',
    },
    
    // Enlace para ver detalles del producto
    productoLink: {
        color: '#1D4ED8', 
        textDecorationLine: 'underline', 
        fontWeight: 'bold',
    },
    
    // ========== DETALLES DE PRODUCTO ==========
    
    // Contenedor para pantalla de detalles
    detallesContainer: {
        flex: 1,
        padding: 16,
        backgroundColor: COLORS.fondoClaro,
        paddingBottom: SAFE_BOTTOM + 16,
    },
    
    // Título en pantalla de detalles
    detallesTitulo: {
        fontSize: 24, 
        color: COLORS.primario, 
        fontWeight: 'bold', 
        marginBottom: 16, 
    },
    
    // Propiedades individuales en detalles
    detallesPropiedad: {
        fontSize: 18, 
        marginBottom: 8,
        color: COLORS.textoOscuro,
    },
    
    // Descripción en pantalla de detalles
    detallesDescripcion: {
        fontSize: 16,
        marginBottom: 16,
        color: COLORS.textoOscuro,
        lineHeight: 22,
    },
    
    // Precio en pantalla de detalles
    detallesPrecio: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.secundario200,
    },
    
    // ========== PERFIL DE USUARIO ==========
    
    // Contenedor para perfil de usuario con padding seguro
    containerPerfil: {
        flex: 1,
        padding: 20,
        backgroundColor: COLORS.fondoClaro,
        alignItems: 'center',
        paddingBottom: SAFE_BOTTOM + 20,
    },
    
    // Texto de perfil
    textPerfil: {
        fontSize: 24,
        color: COLORS.colortext,
        fontWeight: 'bold',
        marginTop: 20,
    },
    
    // ========== HORARIO ==========
    
    // Contenedor para horario con padding seguro
    containerHorario: {
        flex: 1,
        padding: 20,
        backgroundColor: COLORS.fondoClaro,
        paddingBottom: SAFE_BOTTOM + 20,
    },
    
    // Texto de horario
    textHorario: {
        fontSize: 24,
        color: COLORS.colortext,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    
    // ========== FAVORITOS ==========
    
    // Contenedor para favoritos con padding seguro
    containerFavoritos: {
        flex: 1,
        padding: 20,
        backgroundColor: COLORS.fondoClaro,
        paddingBottom: SAFE_BOTTOM + 20,
    },
    
    // Texto de favoritos
    textFavoritos: {
        fontSize: 24,
        color: COLORS.colortext,
        fontWeight: 'bold',
    },
    
    // ========== ESTILOS ADICIONALES ==========
    
    // Texto de descripción general
    textDescription: {
        fontSize: 16,
        color: COLORS.textoOscuro,
        lineHeight: 22,
        marginBottom: 16,
    },
    
    // Título de sección
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.primario,
        marginBottom: 15,
        marginTop: 10,
    },
    
    // Card o tarjeta contenedora
    cardContainer: {
        backgroundColor: COLORS.terciario,
        borderRadius: 8,
        padding: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    
    // Contenedor centrado
    centeredContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: COLORS.fondoClaro,
    },
    
    // Texto centrado
    centeredText: {
        textAlign: 'center',
        marginVertical: 10,
    }
});