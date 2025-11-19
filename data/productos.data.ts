// Importar la interfaz de producto
import { Producto } from "@/interfaces/producto.interface";

// Array de productos de ejemplo para la aplicación
export const productos: Producto[] = [
  {
    id: '1',
    titulo: 'Novela "El Laberinto de los Espíritus"',
    descripcion: 'Sumérgete en la cautivadora conclusión de la saga del Cementerio de los Libros Olvidados. Una historia épica de intriga, amor y secretos que te atrapará desde la primera página.',
    precio: 24.95,
  },
  {
    id: '2',
    titulo: 'Set de Lápices de Colores Premium (24 unidades)',
    descripcion: 'Desata tu creatividad con este set de lápices de colores de alta calidad. Colores vibrantes y suaves, perfectos para artistas, estudiantes o cualquier amante del dibujo.',
    precio: 18.50,
  },
  {
    id: '3',
    titulo: 'Cuaderno de Tapa Dura A5 - Rayado',
    descripcion: 'Un compañero ideal para tus ideas y notas. Este cuaderno de tapa dura con páginas rayadas ofrece durabilidad y un tacto agradable, perfecto para el uso diario.',
    precio: 7.99,
  },
  {
    id: '4',
    titulo: 'Marcadores Fluorescentes Surtidos (6 unidades)',
    descripcion: 'Resalta la información clave en tus textos con este práctico set de marcadores fluorescentes. Colores brillantes y duraderos para tus estudios y organización.',
    precio: 5.25,
  },
  {
    id: '5',
    titulo: 'Biografía "Frida Kahlo: Una Vida en Arte"',
    descripcion: 'Descubre la fascinante vida y obra de la icónica artista Frida Kahlo en esta biografía ilustrada. Un viaje profundo por su arte, sus pasiones y su legado.',
    precio: 32.00,
  }
];