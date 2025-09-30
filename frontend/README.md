# Farm-U Frontend

Frontend moderno para el sistema de gestión farmacéutica Farm-U, construido con Next.js 15 y React 18.

## 🚀 Tecnologías

-   **Next.js 15** - Framework de React con App Router
-   **React 18** - Biblioteca de UI
-   **TypeScript** - Tipado estático
-   **Material-UI (MUI)** - Componentes de UI
-   **React Hook Form** - Manejo de formularios
-   **Zod** - Validación de esquemas
-   **TanStack Query** - Manejo de estado del servidor
-   **React Hot Toast** - Notificaciones

## 🛠️ Instalación y Configuración

### Prerrequisitos

-   Node.js 18+
-   npm o yarn
-   API Laravel corriendo en `http://localhost:8000`

### Instalación

```bash
cd frontend
npm install
```

### Configuración

1. Configura las variables de entorno en `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Desarrollo

```bash
npm run dev
```

El frontend estará disponible en `http://localhost:3000`.

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── login/              # Página de login
│   ├── dashboard/          # Dashboard principal
│   ├── layout.tsx          # Layout principal
│   └── page.tsx            # Página de inicio
├── components/             # Componentes reutilizables
│   └── auth/               # Componentes de autenticación
├── hooks/                  # Custom hooks
│   └── useAuth.ts          # Hook de autenticación
├── lib/                    # Utilidades y configuraciones
│   ├── api.ts              # Cliente de API
│   └── validations/        # Esquemas de validación
├── providers/              # Providers de contexto
│   ├── ThemeProvider.tsx   # Proveedor de tema MUI
│   ├── QueryProvider.tsx   # Proveedor de TanStack Query
│   └── index.tsx           # Combinador de providers
└── types/                  # Definiciones de tipos TypeScript
    └── auth.ts             # Tipos de autenticación
```

## 🔐 Autenticación

El sistema utiliza JWT tokens para la autenticación:

-   Los tokens se almacenan en `localStorage`
-   Se incluyen automáticamente en las peticiones a la API
-   Redirección automática en caso de expiración

## 📱 Funcionalidades Implementadas

### ✅ Autenticación

-   Formulario de login con Material-UI
-   Validación con Zod y React Hook Form
-   Manejo de JWT tokens en localStorage
-   Protección de rutas automática
-   Manejo de errores y notificaciones

### ✅ Dashboard Principal

-   **Layout Moderno**: Sidebar colapsible + TopBar responsivo
-   **Navegación**: Menú lateral con submódulos de Inventario
-   **Buscador Global**: En la barra superior
-   **Notificaciones**: Badge con contador de alertas
-   **Perfil de Usuario**: Menú desplegable con opciones

### ✅ Sidebar de Navegación

-   **Home**: Dashboard principal
-   **Inventario** (expandible):
    -   Fármacos
    -   Categorías
    -   Movimientos
    -   Alertas de Stock
-   **Reportes**: Módulo de reportes
-   **Configuración**: Ajustes del sistema

### ✅ Indicadores (Cards)

-   Total de Fármacos
-   Almacenes Activos
-   Alertas de Stock
-   Movimientos del Día
-   Valor del Inventario

### ✅ Gestión de Almacenes

-   **Cards Informativos** para cada tipo:
    -   🏥 Botiquín Principal
    -   🚑 Carro de Urgencias
    -   💼 Maletín de Emergencias
-   **Indicadores Visuales**:
    -   Cantidad de fármacos
    -   Stock físico vs máximo
    -   Barra de progreso de capacidad
    -   Botón de "Más información"

### ✅ Tabla de Fármacos (Material React Table)

-   **Columnas**: Código, Nombre, Categoría, Área, Stock (Actual/Min/Max), Cantidad a Reponer, Precio
-   **Funcionalidades**:
    -   Búsqueda global
    -   Filtros por columna
    -   Ordenamiento
    -   Paginación
    -   Alertas visuales para stock bajo
    -   Acciones por fila (Ver/Editar)

### ✅ Almacenamiento de Token

El token JWT se almacena en `localStorage` con las siguientes características:

-   **Clave**: `auth_token`
-   **Inclusión automática**: En todas las peticiones API via interceptor
-   **Limpieza automática**: Al cerrar sesión o expirar
-   **Persistencia**: Mantiene la sesión entre reinicios del browser

## 🔧 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run lint         # Linting con ESLint
```
