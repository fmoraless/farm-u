# Farm-U Frontend

Frontend moderno para el sistema de gestión farmacéutica Farm-U, construido con Next.js 15 y React 18.

## 🚀 Tecnologías

- **Next.js 15** - Framework de React con App Router
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Material-UI (MUI)** - Componentes de UI
- **React Hook Form** - Manejo de formularios
- **Zod** - Validación de esquemas
- **TanStack Query** - Manejo de estado del servidor
- **React Hot Toast** - Notificaciones

## 🛠️ Instalación y Configuración

### Prerrequisitos

- Node.js 18+ 
- npm o yarn
- API Laravel corriendo en `http://localhost:8000`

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

- Los tokens se almacenan en `localStorage`
- Se incluyen automáticamente en las peticiones a la API
- Redirección automática en caso de expiración

## 📱 Funcionalidades Implementadas

### ✅ Login
- Formulario de inicio de sesión con Material-UI
- Validación con Zod y React Hook Form
- Manejo de errores y notificaciones
- Redirección automática post-login

### 🚧 En Desarrollo
- Dashboard principal
- Gestión de fármacos
- Gestión de pedidos
- Gestión de salidas

## 🔧 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run lint         # Linting con ESLint
```
