// Script para migrar productos a Firebase
// Copia este código en la consola del navegador cuando estés en tu app
// O créalo como un componente temporal para ejecutarlo una sola vez

import { collection, addDoc } from 'firebase/firestore';
import { db } from './firebase';

export const products = [
  {
    name: 'Laptop Gaming MSI',
    category: 'laptops',
    price: 1299.99,
    stock: 5,
    description: 'Laptop gaming de alto rendimiento con procesador Intel Core i7, 16GB RAM, RTX 3060, pantalla 144Hz.',
    img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop'
  },
  {
    name: 'MacBook Pro M2',
    category: 'laptops',
    price: 1999.99,
    stock: 3,
    description: 'MacBook Pro con chip M2, 16GB RAM unificada, 512GB SSD, pantalla Retina 14 pulgadas.',
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop'
  },
  {
    name: 'Laptop Dell XPS 13',
    category: 'laptops',
    price: 1199.99,
    stock: 7,
    description: 'Ultrabook compacta con Intel Core i5, 8GB RAM, 256GB SSD, pantalla InfinityEdge.',
    img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop'
  },
  {
    name: 'Mouse Logitech G502',
    category: 'perifericos',
    price: 79.99,
    stock: 15,
    description: 'Mouse gaming con sensor HERO 25K, 11 botones programables, iluminación RGB.',
    img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop'
  },
  {
    name: 'Teclado Mecánico Razer',
    category: 'perifericos',
    price: 129.99,
    stock: 10,
    description: 'Teclado mecánico con switches Razer Green, iluminación RGB Chroma, reposamuñecas magnético.',
    img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop'
  },
  {
    name: 'Auriculares HyperX Cloud',
    category: 'perifericos',
    price: 99.99,
    stock: 12,
    description: 'Auriculares gaming con sonido envolvente 7.1, micrófono desmontable, compatibles con múltiples plataformas.',
    img: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=300&fit=crop'
  },
  {
    name: 'Monitor Samsung 27" 4K',
    category: 'monitores',
    price: 449.99,
    stock: 8,
    description: 'Monitor 4K UHD de 27 pulgadas, tecnología IPS, 99% sRGB, ideal para diseño y gaming.',
    img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop'
  },
  {
    name: 'Monitor LG UltraWide',
    category: 'monitores',
    price: 599.99,
    stock: 4,
    description: 'Monitor ultrawide 34 pulgadas, resolución QHD, 144Hz, curvo, ideal para productividad y entretenimiento.',
    img: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=400&h=300&fit=crop'
  },
  {
    name: 'Monitor ASUS ROG 240Hz',
    category: 'monitores',
    price: 399.99,
    stock: 6,
    description: 'Monitor gaming 24.5 pulgadas, Full HD, 240Hz, 1ms de respuesta, tecnología G-SYNC.',
    img: 'https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=400&h=300&fit=crop'
  },
  {
    name: 'SSD Samsung 1TB',
    category: 'componentes',
    price: 129.99,
    stock: 20,
    description: 'SSD NVMe M.2 de 1TB, velocidades de lectura hasta 7000MB/s, ideal para gaming y edición.',
    img: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400&h=300&fit=crop'
  },
  {
    name: 'RAM Corsair 16GB DDR4',
    category: 'componentes',
    price: 79.99,
    stock: 25,
    description: 'Memoria RAM 16GB (2x8GB) DDR4 3200MHz, iluminación RGB, optimizada para gaming.',
    img: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=400&h=300&fit=crop'
  },
  {
    name: 'Fuente EVGA 750W',
    category: 'componentes',
    price: 119.99,
    stock: 15,
    description: 'Fuente de poder 750W 80 Plus Gold, modular, certificación 10 años, ideal para PCs de alto rendimiento.',
    img: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=300&fit=crop'
  },
  {
    name: 'Laptop ASUS TUF Gaming',
    category: 'laptops',
    price: 1399.99,
    stock: 6,
    description: 'Laptop gaming robusta con AMD Ryzen 7, 16GB RAM, RTX 4060, pantalla 165Hz, diseño militar-grade.',
    img: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=300&fit=crop'
  },
  {
    name: 'Webcam Logitech C920',
    category: 'perifericos',
    price: 89.99,
    stock: 18,
    description: 'Webcam Full HD 1080p, micrófono dual integrado, ideal para streaming y videollamadas profesionales.',
    img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop'
  },
  {
    name: 'Monitor BenQ 32" 4K',
    category: 'monitores',
    price: 549.99,
    stock: 5,
    description: 'Monitor profesional 32 pulgadas, 4K UHD, tecnología Eye-Care, 100% Rec.709, ideal para diseñadores.',
    img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop'
  },
  {
    name: 'Tarjeta Gráfica RTX 4070',
    category: 'componentes',
    price: 649.99,
    stock: 8,
    description: 'GPU NVIDIA RTX 4070, 12GB GDDR6X, Ray Tracing, DLSS 3.0, perfecta para gaming 1440p y 4K.',
    img: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=300&fit=crop'
  }
];

// Función para subir productos a Firestore
export const uploadProductsToFirestore = async () => {
  try {
    const productsCollection = collection(db, 'products');
    
    for (const product of products) {
      await addDoc(productsCollection, product);
      console.log(`Producto "${product.name}" agregado con éxito`);
    }
    
    console.log('Todos los productos fueron agregados a Firestore');
  } catch (error) {
    console.error('Error al subir productos:', error);
  }
};
