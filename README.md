# Master Bytes - E-commerce React

Proyecto final del curso de React en Coderhouse. Una aplicación de e-commerce desarrollada con React y Vite, que permite navegar por un catálogo de productos tecnológicos, agregar items al carrito y realizar compras.

## 🚀 Características

- ✅ Navegación entre categorías de productos (Laptops, Periféricos, Monitores, Componentes)
- ✅ Detalle de cada producto con información completa
- ✅ Contador de cantidad con validaciones de stock
- ✅ Carrito de compras funcional con Context API
- ✅ Formulario de checkout con validaciones
- ✅ Integración con Firebase/Firestore para productos y órdenes
- ✅ Renderizado condicional de loaders y mensajes
- ✅ Navegación tipo Single Page Application (sin recargas)
- ✅ Diseño responsive

## 📋 Requisitos Previos

- Node.js (versión 14 o superior)
- npm o yarn
- Cuenta de Firebase (para la base de datos)

## 🔧 Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/LucioBrandoni/NavegaLasRutas-Brandoni.git
cd NavegaLasRutas+Brandoni
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura Firebase:
   - Ve a [Firebase Console](https://console.firebase.google.com/)
   - Crea un nuevo proyecto o usa uno existente
   - Ve a Project Settings > Your apps > Web app
   - Copia las credenciales de configuración
   - Abre el archivo `src/services/firebase.js`
   - Reemplaza las credenciales de ejemplo con tus credenciales reales:

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};
```

4. Crea las colecciones en Firestore:
   - En Firebase Console, ve a Firestore Database
   - Crea una colección llamada `products`
   - Crea una colección llamada `orders`

5. (Opcional) Sube los productos iniciales a Firestore:
   - Puedes usar el script `src/services/seedProducts.js`
   - Importa la función `uploadProductsToFirestore` en un componente temporal
   - Ejecútala una sola vez para poblar tu base de datos

## 🏃‍♂️ Ejecución

Inicia el servidor de desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🏗️ Construir para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

## 📦 Deploy

Para deployar en GitHub Pages:
```bash
npm run deploy
```

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes de React
│   ├── NavBar.jsx      # Barra de navegación
│   ├── CartWidget.jsx  # Ícono del carrito
│   ├── ItemListContainer.jsx
│   ├── ItemList.jsx
│   ├── Item.jsx
│   ├── ItemDetailContainer.jsx
│   ├── ItemDetail.jsx
│   ├── ItemCount.jsx   # Contador de cantidad
│   ├── Cart.jsx        # Vista del carrito
│   ├── CartItem.jsx    # Item individual del carrito
│   ├── CheckoutForm.jsx # Formulario de checkout
│   └── NotFound.jsx    # Página 404
├── context/
│   └── CartContext.jsx # Context API para el carrito
├── services/
│   ├── firebase.js     # Configuración de Firebase
│   └── seedProducts.js # Script para subir productos
├── data/
│   └── products.js     # Productos mock (opcional)
├── App.jsx             # Componente principal
└── main.jsx           # Punto de entrada
```

## 🛠️ Tecnologías Utilizadas

- **React** 19.2.0 - Biblioteca de UI
- **Vite** 7.2.4 - Build tool y dev server
- **React Router DOM** 7.10.1 - Navegación
- **Firebase** - Base de datos Firestore
- **CSS** - Estilos personalizados

## 📝 Funcionalidades Principales

### Catálogo de Productos
- Listado de productos con imágenes, nombre, precio y categoría
- Filtrado por categorías
- Vista detallada de cada producto

### Carrito de Compras
- Agregar productos con cantidad personalizada
- Ver resumen del carrito
- Modificar cantidades
- Eliminar productos
- Calcular total automáticamente

### Checkout
- Formulario con validaciones:
  - Nombre completo
  - Teléfono (10 dígitos)
  - Email con confirmación
- Generación de orden en Firebase
- Confirmación con ID de orden

## 🎨 Características de UX

- **Loaders**: Mensajes de "Cargando..." mientras se obtienen datos
- **Mensajes condicionales**: "Sin stock", "Carrito vacío", etc.
- **Validaciones**: Controles de stock, formato de email, etc.
- **Feedback visual**: Confirmación de compra con ID de orden
- **Navegación fluida**: Sin recargas de página (SPA)

## 🔒 Variables de Entorno (Opcional)

Para mayor seguridad, puedes usar variables de entorno:

1. Crea un archivo `.env` en la raíz del proyecto
2. Agrega tus credenciales:
```
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

3. Modifica `firebase.js` para usar las variables:
```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  // ... etc
};
```

4. **IMPORTANTE**: Agrega `.env` a tu `.gitignore`

## 📸 Capturas

(Aquí puedes agregar capturas de pantalla de tu aplicación)

## 👤 Autor

Lucio Brandoni

## 📄 Licencia

Este proyecto fue creado como parte del curso de React en Coderhouse.

## 🙏 Agradecimientos

- Coderhouse
- Profesor/a y tutores del curso
- Compañeros de clase
