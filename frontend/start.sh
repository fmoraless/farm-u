#!/bin/bash

# Farm-U Frontend Startup Script

echo "🚀 Iniciando Farm-U Frontend..."
echo ""

# Verificar si existe node_modules
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
    echo ""
fi

# Verificar variables de entorno
if [ ! -f ".env.local" ]; then
    echo "⚙️  Creando archivo de configuración..."
    echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api" > .env.local
    echo ""
fi

echo "🌐 Iniciando servidor de desarrollo..."
echo "Frontend disponible en: http://localhost:3000"
echo "API Laravel debe estar en: http://localhost:8000"
echo ""
echo "Presiona Ctrl+C para detener el servidor"
echo ""

npm run dev
