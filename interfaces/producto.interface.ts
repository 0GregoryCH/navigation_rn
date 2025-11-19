// Interfaz que define la estructura de un producto en la aplicación
export interface Producto {
    id: string;           // Identificador único del producto
    titulo: string;       // Nombre del producto
    descripcion: string;  // Descripción detallada
    precio: number;       // Precio en formato numérico
}