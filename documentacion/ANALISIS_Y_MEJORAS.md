# 📋 Análisis Integral del Proyecto Farm-U
## Informe de Oportunidades de Mejora e Integración de Inteligencia Artificial

> **Fecha:** Marzo 2026  
> **Versión del proyecto analizada:** Laravel 10 + Next.js 15  
> **Autor del análisis:** GitHub Copilot Coding Agent

---

## 📌 Tabla de Contenidos

1. [Resumen Ejecutivo](#1-resumen-ejecutivo)
2. [Descripción del Proyecto Actual](#2-descripción-del-proyecto-actual)
3. [Análisis de la Arquitectura](#3-análisis-de-la-arquitectura)
4. [Oportunidades de Mejora en el Código (Backend)](#4-oportunidades-de-mejora-en-el-código-backend)
5. [Oportunidades de Mejora en el Código (Frontend)](#5-oportunidades-de-mejora-en-el-código-frontend)
6. [Oportunidades de Mejora Visual y UX](#6-oportunidades-de-mejora-visual-y-ux)
7. [Integración de Inteligencia Artificial](#7-integración-de-inteligencia-artificial)
8. [Roadmap de Implementación](#8-roadmap-de-implementación)
9. [Resumen de Prioridades](#9-resumen-de-prioridades)

---

## 1. Resumen Ejecutivo

**Farm-U** es un sistema de gestión de inventario farmacéutico orientado a áreas de urgencias hospitalarias. Actualmente es una aplicación CRUD tradicional con capacidades básicas de seguimiento de stock, retiros de medicamentos y alertas simples.

El sistema tiene una base tecnológica sólida (Laravel 10 + Next.js 15 + TypeScript + MUI) pero presenta **oportunidades significativas** tanto en calidad de código como en experiencia de usuario. Más relevante aún, el dominio de datos del sistema lo convierte en un candidato ideal para la incorporación de **Inteligencia Artificial**, que podría transformar radicalmente su propuesta de valor.

### Hallazgos Clave

| Área | Estado | Prioridad de Mejora |
|------|--------|---------------------|
| Calidad de código backend | 🟡 Regular | Alta |
| Calidad de código frontend | 🟢 Buena | Media |
| Experiencia de usuario | 🟡 Básica | Alta |
| Cobertura de pruebas | 🔴 Mínima | Alta |
| Funcionalidades de IA | 🔴 Inexistente | Alta (oportunidad) |
| Seguridad y autorización | 🟡 Incompleta | Alta |
| Documentación | 🟢 Buena | Baja |

---

## 2. Descripción del Proyecto Actual

### ¿Qué es Farm-U?

Farm-U es un sistema de gestión de inventario farmacéutico diseñado para el control de medicamentos en áreas críticas de urgencias hospitalarias. Gestiona tres tipos de almacenamientos principales:

- **Botiquín de Urgencias** – Farmacia principal del área de urgencias
- **Carro de Paro** – Medicamentos para reanimación cardiopulmonar
- **Maletín de Urgencias** – Kit de emergencias portátil

### Funcionalidades Actuales

```
✅ Autenticación con roles (admin / usuario normal)
✅ CRUD completo de fármacos (descripción, dosis, forma farmacéutica, stock, vencimiento)
✅ CRUD de áreas de almacenamiento
✅ Registro de salidas/retiros de medicamentos
✅ Control de stock con alerta cuando baja del 20% del máximo
✅ Detección de medicamentos próximos a vencer (≤ 30 días) y vencidos
✅ Dashboard con estadísticas básicas
✅ API RESTful para integración con aplicaciones móviles
✅ Documentación de API para React Native y Postman
```

### Stack Tecnológico

**Backend:**
- PHP 8.1+ con Laravel 10
- MySQL (migraciones Eloquent)
- Laravel Sanctum (autenticación por tokens)
- AdminLTE (vistas Blade - legacy)

**Frontend:**
- Next.js 15 (App Router)
- React 19 + TypeScript
- Material-UI (MUI) v7
- React Query v5 (gestión de estado del servidor)
- React Hook Form + Zod (formularios y validación)
- Tailwind CSS v4

---

## 3. Análisis de la Arquitectura

### Diagrama de la Arquitectura Actual

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENTES                              │
│  ┌──────────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  Next.js (Web)   │  │ React Native │  │   Postman    │  │
│  │  frontend/src/   │  │  (Móvil)     │  │   (Tests)    │  │
│  └────────┬─────────┘  └──────┬───────┘  └──────┬───────┘  │
└───────────┼────────────────────┼─────────────────┼──────────┘
            │                    │                  │
            └────────────────────┼──────────────────┘
                                 │ HTTP / JSON (API REST)
┌────────────────────────────────▼──────────────────────────┐
│                     Laravel 10 (Backend)                    │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ API Routes  │  │ Web Routes   │  │   Middleware      │  │
│  │ /api/...    │  │ (Blade/Legacy│  │   Sanctum Auth   │  │
│  └──────┬──────┘  └──────┬───────┘  └──────────────────┘  │
│         │                │                                  │
│  ┌──────▼────────────────▼──────┐                          │
│  │         Controllers           │                          │
│  │  Api/FarmacoController        │                          │
│  │  Api/AreaController           │                          │
│  │  Api/SalidaController         │                          │
│  │  Api/DashboardController      │                          │
│  │  Api/AuthController           │                          │
│  └──────────────┬────────────────┘                          │
│                 │ Eloquent ORM                               │
│  ┌──────────────▼────────────────┐                          │
│  │            Models              │                          │
│  │  Farmaco  Area  Salida  User   │                          │
│  └──────────────┬────────────────┘                          │
└─────────────────┼──────────────────────────────────────────┘
                  │
┌─────────────────▼──────────────────────────────────────────┐
│                    Base de Datos MySQL                       │
│  farmacos │ areas │ area_farmaco │ salidas │ farmaco_salida  │
│  users    │ personal_access_tokens │ pedidos (vacía)        │
└─────────────────────────────────────────────────────────────┘
```

### Fortalezas de la Arquitectura Actual

- ✅ **Separación clara de responsabilidades**: API REST independiente del frontend
- ✅ **Autenticación segura**: Laravel Sanctum con tokens Bearer
- ✅ **Tipo fuerte en el frontend**: TypeScript en toda la capa Next.js
- ✅ **Gestión de estado eficiente**: React Query para cache y sincronización del servidor
- ✅ **Modelo de datos bien diseñado**: Relaciones Eloquent correctas (BelongsToMany, HasMany)
- ✅ **Accessors útiles** en el modelo `Farmaco`: `isExpiringSoon`, `isExpired`, `isLowStock`
- ✅ **Validación en la API**: Reglas de validación implementadas en controladores

### Debilidades de la Arquitectura

- ❌ **Doble frontend sin integración**: Existe tanto Blade (legacy) como Next.js, creando redundancia
- ❌ **Sin capa de servicios**: La lógica de negocio está en los controladores (viola SRP)
- ❌ **Sin caché de base de datos**: No se usa Redis/Memcached para queries costosas
- ❌ **Sin colas de trabajo**: No hay jobs asíncronos para tareas pesadas (reportes, notificaciones)
- ❌ **Sin sistema de eventos**: No hay Event/Listener para auditoría o notificaciones
- ❌ **Sin tests automatizados**: Solo existe el esqueleto de tests de Laravel

---

## 4. Oportunidades de Mejora en el Código (Backend)

### 🔴 Crítico – Resolver Cuanto Antes

#### 4.1 Código Duplicado: Queries por Área de Almacenamiento

**Problema:** La misma query de filtrado por nombre de área se repite en **5+ lugares** del código:

```php
// Aparece en: DashboardController.php, HomeController.php, AreaController.php (Web)
$botiquin = Farmaco::whereHas('areas', function ($query) {
    $query->where('nombre_area', 'botiquín urgencias');
})->with(['areas'])->get();
```

**Solución recomendada:** Crear un `Scope` en el modelo `Farmaco` y un servicio reutilizable:

```php
// En app/Models/Farmaco.php - Agregar scopes
public function scopeInBotiquin($query) {
    return $query->whereHas('areas', fn($q) => $q->where('nombre_area', 'botiquín urgencias'));
}
public function scopeInCarro($query) {
    return $query->whereHas('areas', fn($q) => $q->where('nombre_area', 'carro de paro urgencias'));
}
public function scopeInMaletin($query) {
    return $query->whereHas('areas', fn($q) => $q->where('nombre_area', 'maletín urgencias'));
}
public function scopeLowStock($query) {
    return $query->whereColumn('stock_fisico', '<=', DB::raw('stock_maximo * 0.2'));
}
public function scopeExpiringSoon($query, int $days = 30) {
    return $query->whereBetween('fecha_vencimiento', [now(), now()->addDays($days)]);
}
```

Con esto, el controlador quedaría limpio y legible:
```php
// En DashboardController.php - Código limpio
$botiquin = Farmaco::inBotiquin()->with('areas')->get();
$carro    = Farmaco::inCarro()->with('areas')->get();
$maletin  = Farmaco::inMaletin()->with('areas')->get();
```

---

#### 4.2 Nombres de Área Hard-codeados

**Problema:** Los strings `'botiquín urgencias'`, `'carro de paro urgencias'`, `'maletín urgencias'` están dispersos en múltiples archivos. Un error tipográfico o cambio de nombre en la base de datos rompe silenciosamente las queries.

**Solución:** Crear un enum o constantes de área:

```php
// app/Enums/AreaNombre.php
enum AreaNombre: string {
    case BOTIQUIN = 'botiquín urgencias';
    case CARRO    = 'carro de paro urgencias';
    case MALETIN  = 'maletín urgencias';
}
```

---

#### 4.3 Sin Validación en Controladores Web (Blade)

**Problema:** Los controladores Blade usan `$request->except('_token')` sin ninguna validación:

```php
// app/Http/Controllers/FarmacoController.php - PROBLEMA
$farmaco = new Farmaco($request->except('_token')); // ❌ Sin validación
$farmaco->save();
```

**Solución:** Usar Form Requests de Laravel para encapsular y reutilizar validación:

```php
// app/Http/Requests/StoreFarmacoRequest.php
public function rules(): array {
    return [
        'descripcion'       => 'required|string|max:255',
        'dosis'             => 'required|string|max:100',
        'forma_farmaceutica'=> 'required|string|max:100',
        'stock_fisico'      => 'required|integer|min:0',
        'stock_maximo'      => 'required|integer|min:1|gte:stock_fisico',
        'fecha_vencimiento' => 'required|date|after:today',
        'controlado'        => 'boolean',
    ];
}
```

---

#### 4.4 Sin Control de Acceso por Rol en la API

**Problema:** Cualquier usuario autenticado puede crear, modificar o eliminar fármacos y áreas. No hay distinción entre roles `admin` y `normal_user`.

```php
// Ruta actual - cualquier usuario autenticado puede eliminar fármacos
Route::delete('/farmacos/{id}', [FarmacoController::class, 'destroy']);
```

**Solución:** Crear middleware de autorización:

```php
// app/Http/Middleware/IsAdmin.php
public function handle(Request $request, Closure $next): Response {
    if (!$request->user() || !$request->user()->isAdmin()) {
        return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
    }
    return $next($request);
}

// En routes/api.php
Route::middleware(['auth:sanctum', 'is_admin'])->group(function () {
    Route::post('/farmacos', ...);
    Route::put('/farmacos/{id}', ...);
    Route::delete('/farmacos/{id}', ...);
    Route::apiResource('areas', ...);
});
```

---

#### 4.5 Mensaje de Error Incorrecto en AreaController (Web)

**Problema:** Se usa `withErrors()` (para errores de validación) en lugar de `with('success', ...)` cuando se elimina un área:

```php
// app/Http/Controllers/AreaController.php - línea 57 (BUG)
return back()->withErrors('Area eliminada con exito!'); // ❌ withErrors es para errores
```

**Solución:**
```php
return back()->with('success', 'Área eliminada con éxito.'); // ✅ Correcto
```

---

### 🟡 Importante – Mejorar en Próximas Iteraciones

#### 4.6 Crear Capa de Servicios

La lógica de negocio actual vive en los controladores. Esto dificulta las pruebas y viola el principio de responsabilidad única:

```
app/Services/
├── FarmacoService.php      # Lógica de stock, vencimiento
├── SalidaService.php       # Lógica de retiro y actualización de stock
├── DashboardService.php    # Estadísticas y agrupación
└── InventarioService.php   # Alertas de stock bajo, reposición
```

---

#### 4.7 Agregar Sistema de Auditoría

No existe registro de quién hizo qué cambio sobre los fármacos. Esto es crítico en un entorno médico.

**Solución recomendada:** Usar el paquete `spatie/laravel-activitylog`:

```bash
composer require spatie/laravel-activitylog
```

```php
// En el modelo Farmaco.php
use Spatie\Activitylog\Traits\LogsActivity;

class Farmaco extends Model {
    use LogsActivity;
    protected static $logAttributes = ['stock_fisico', 'fecha_vencimiento', 'controlado'];
    protected static $logOnlyDirty = true;
}
```

---

#### 4.8 Agregar Notificaciones y Jobs Asincrónicos

El sistema no envía alertas automáticas cuando hay:
- Stock bajo
- Medicamentos próximos a vencer
- Medicamentos vencidos

**Solución:** Crear Jobs programados con Laravel Scheduler:

```php
// app/Console/Commands/CheckExpiredFarmacos.php
// app/Console/Commands/CheckLowStock.php
// app/Notifications/FarmacoExpiringSoon.php
// app/Notifications/LowStockAlert.php
```

En `app/Console/Kernel.php`:
```php
$schedule->command('farmacos:check-expiry')->dailyAt('08:00');
$schedule->command('farmacos:check-stock')->dailyAt('09:00');
```

---

#### 4.9 Eliminar Código Muerto y Comentarios Debug

Los siguientes fragmentos deben ser eliminados antes de producción:

```php
// app/Http/Controllers/AreaController.php
//dd($areas);  // Líneas 67, 77, 87 - Debug

// app/Http/Controllers/FarmacoController.php
//dd($request->all());  // Línea 64 - Debug

// app/Http/Controllers/AreaFarmacoController.php
//dd($request->all());  // Línea 21 - Debug
```

---

#### 4.10 Tabla `pedidos` Sin Implementar

El modelo `Pedido` y controlador `PedidoController` están vacíos. Se debe decidir si implementar la funcionalidad de pedidos/órdenes de reposición o eliminar los archivos:

```
app/Models/Pedido.php           → Implementar o eliminar
app/Http/Controllers/PedidoController.php → Implementar o eliminar
database/migrations/..._pedidos.php       → Implementar o eliminar
```

---

#### 4.11 Agregar Tests Automatizados

La carpeta `tests/` está prácticamente vacía. Los tests son críticos para un sistema médico:

```php
// tests/Feature/Api/FarmacoTest.php
public function test_can_create_farmaco_with_valid_data(): void { ... }
public function test_stock_decrements_correctly_on_salida(): void { ... }
public function test_cannot_create_salida_with_insufficient_stock(): void { ... }

// tests/Unit/FarmacoModelTest.php
public function test_farmaco_is_low_stock_when_below_20_percent(): void { ... }
public function test_farmaco_is_expiring_soon_within_30_days(): void { ... }
```

---

## 5. Oportunidades de Mejora en el Código (Frontend)

### 🔴 Crítico

#### 5.1 Acciones de Tabla Sin Implementar

Los botones "Ver" y "Editar" en `FarmacosTable.tsx` solo hacen `console.log()`:

```tsx
// frontend/src/components/dashboard/FarmacosTable.tsx - LÍNEAS 229-241
onClick={() => console.log("Ver:", row.original)}  // ❌ No hace nada
onClick={() => console.log("Editar:", row.original)} // ❌ No hace nada
```

**Solución:** Conectar con navegación real y modales/drawer de edición.

---

#### 5.2 Token Refresh Sin Implementar

Existe el método `refreshToken()` en `api.ts` pero nunca es invocado. Si el token expira, el usuario simplemente ve errores de red en lugar de ser redirigido al login:

```typescript
// frontend/src/lib/api.ts - El método existe pero nunca se llama
async refreshToken(): Promise<void> { ... }
```

**Solución:** Agregar interceptor de respuesta para manejar errores 401:

```typescript
private async request<T>(endpoint: string, options: RequestInit): Promise<T> {
    const response = await fetch(url, config);
    if (response.status === 401) {
        // Intentar refresh o redirigir al login
        this.removeToken();
        window.location.href = '/login';
        throw new Error('Session expired');
    }
    // ...
}
```

---

#### 5.3 Rutas del Sidebar Sin Páginas Correspondientes

El `Sidebar.tsx` lista rutas como `/dashboard/farmacos`, `/dashboard/categorias`, `/dashboard/movimientos`, `/dashboard/alertas`, `/dashboard/reportes`, `/dashboard/configuracion`, pero ninguna de estas páginas existe en `frontend/src/app/`:

```
frontend/src/app/
├── page.tsx        ✅ Existe
├── login/          ✅ Existe
└── dashboard/      ✅ Existe (solo la raíz)
    ├── farmacos/   ❌ No existe
    ├── alertas/    ❌ No existe
    ├── reportes/   ❌ No existe
    └── ...
```

**Solución:** Implementar las páginas faltantes o marcar los ítems del sidebar como "próximamente" para evitar navegar a páginas 404.

---

### 🟡 Importante

#### 5.4 Tipos Desacoplados del Backend

Los tipos `FarmacoResumen` en `frontend/src/types/dashboard.ts` tienen campos (`codigo`, `categoria`, `precio_unitario`) que **no existen** en la API del backend (`farmacos` solo tiene `descripcion`, `dosis`, `forma_farmaceutica`, etc.). Esto indica que el frontend está preparado para una versión futura del API que aún no existe.

**Recomendación:** Sincronizar los tipos TypeScript con los campos reales del backend, o documentar claramente los campos pendientes de implementar.

---

#### 5.5 Clave de Autenticación en `localStorage`

El token de Sanctum se almacena en `localStorage`, lo que lo expone a ataques XSS. En un entorno médico, esto es un riesgo de seguridad importante.

**Solución recomendada:** Usar cookies `httpOnly` o `sessionStorage` con protecciones adicionales. Considerar `next-auth` para gestión segura de sesiones.

---

#### 5.6 Sin Gestión de Estado Global del Usuario

La información del usuario se carga en el hook `useAuth` pero no existe un store global (Zustand, Redux, Jotai). Si múltiples componentes necesitan el usuario, cada uno hace su propia llamada:

**Solución:** Crear un contexto o store de usuario:
```typescript
// Usar el QueryClient de React Query como store global
const { data: user } = useQuery({ queryKey: ['me'], queryFn: authApi.me });
```

---

## 6. Oportunidades de Mejora Visual y UX

### 6.1 Dashboard: Agregar Visualizaciones de Datos

El dashboard actual es básico. Se recomienda incorporar gráficos interactivos:

| Gráfico Propuesto | Librería Sugerida | Valor para el Usuario |
|---|---|---|
| **Tendencia de stock** (línea temporal) | Recharts / Chart.js | Ver evolución histórica |
| **Distribución por área** (pie chart) | Recharts | Ver balance entre áreas |
| **Medicamentos por vencer** (barras) | Recharts | Priorizar reposición |
| **Retiros por día/semana** (barras) | Recharts | Detectar patrones de uso |
| **Gauge de stock** por área | MUI + SVG | Estado visual inmediato |

```bash
npm install recharts
# o
npm install @nivo/core @nivo/line @nivo/bar @nivo/pie
```

---

### 6.2 Sistema de Alertas Visual Mejorado

Actualmente las alertas de stock bajo y vencimiento solo aparecen como datos en tabla. Se sugiere:

- **Panel de alertas dedicado** en el dashboard (badge con contador en sidebar)
- **Código de colores consistente**: 
  - 🔴 Rojo: vencido o stock crítico (< 10%)
  - 🟠 Naranja: próximo a vencer (< 30 días) o stock bajo (< 20%)
  - 🟢 Verde: estado normal
- **Toast notifications automáticos** al cargar el dashboard si hay alertas activas
- **Barra de alertas sticky** en la parte superior del layout

---

### 6.3 Diseño Responsivo para Tablets/Móviles

La interfaz actual está diseñada principalmente para escritorio. Dado que el personal médico frecuentemente usa tablets y móviles en el piso hospitalario:

- **Adaptar el sidebar** para colapsar en pantallas medianas
- **Tarjetas de área** responsivas con breakpoints MUI
- **Tabla de fármacos** con vista de tarjetas en móvil (alternativa a la tabla)
- **Formularios** optimizados para entrada táctil

---

### 6.4 Flujo de Retiro de Medicamentos (Salidas) Mejorado

El proceso actual de registro de salida es un formulario básico. Se puede mejorar con:

- **Búsqueda de fármaco** con autocompletado (buscando por nombre o código)
- **Indicador visual de stock** al seleccionar el fármaco (barra de progreso)
- **Confirmación con resumen** antes de confirmar el retiro
- **Escaneo de código de barras** (via cámara del dispositivo)
- **Historial reciente** del usuario en la misma pantalla

---

### 6.5 Página de Perfil de Fármaco

Actualmente no existe una página de detalle por fármaco. Se recomienda crear `/dashboard/farmacos/[id]` con:

- Ficha completa del medicamento
- Gráfico histórico de stock
- Lista de retiros recientes
- Alertas activas del medicamento
- Botones de acción (editar, registrar retiro, ver en área)

---

### 6.6 Modo Oscuro

La aplicación usa MUI con tema personalizable. Agregar soporte de modo oscuro es relativamente simple y mejora la experiencia en entornos con poca luz (como guardias nocturnas):

```typescript
// frontend/src/providers/ThemeProvider.tsx
const [mode, setMode] = useState<'light' | 'dark'>('light');
const theme = createTheme({ palette: { mode } });
```

---

### 6.7 Mejoras de Accesibilidad (A11y)

Para un sistema usado en contextos médicos críticos:

- **Labels ARIA** en todos los formularios e iconos
- **Contraste de colores** suficiente para usuarios con daltonismo
- **Navegación por teclado** completa
- **Mensajes de error descriptivos** en formularios (no solo "campo requerido")

---

## 7. Integración de Inteligencia Artificial

Esta es la sección más estratégica del informe. Farm-U maneja datos valiosos sobre consumo de medicamentos, patrones de stock y comportamiento de retiros. Estos datos son el insumo perfecto para modelos de IA.

A continuación se presentan **8 casos de uso concretos de IA**, ordenados de menor a mayor complejidad de implementación.

---

### 🤖 CASO 1: Predicción de Stock y Alertas Inteligentes
**Complejidad:** Baja | **Impacto:** Alto | **Tiempo estimado:** 2-3 semanas

#### ¿Qué hace actualmente el sistema?
Alerta cuando el stock baja del 20% del máximo (`stock_fisico <= stock_maximo * 0.2`). Esta regla es estática y no considera patrones históricos.

#### ¿Qué podría hacer con IA?
Un modelo de **regresión lineal o ARIMA** sobre el historial de salidas podría predecir cuándo se agotará el stock de cada medicamento, considerando:
- Día de la semana (más retiros los lunes)
- Temporadas (más retiros de antifebril en invierno)
- Tendencia histórica del medicamento

#### Implementación sugerida

**Backend (Python microservicio o integración PHP):**
```python
# Servicio de predicción usando scikit-learn
from sklearn.linear_model import LinearRegression
import pandas as pd

def predict_stockout_days(farmaco_id: int, historical_salidas: list) -> int:
    """Predice cuántos días quedan hasta que se agote el stock"""
    df = pd.DataFrame(historical_salidas)
    df['fecha'] = pd.to_datetime(df['fecha_salida'])
    df = df.groupby('fecha')['cantidad_salida'].sum().reset_index()
    
    # Calcular consumo promedio diario con tendencia
    model = LinearRegression()
    X = df.index.values.reshape(-1, 1)
    y = df['cantidad_salida'].cumsum().values
    model.fit(X, y)
    
    # Proyectar días hasta agotamiento
    daily_rate = model.coef_[0]
    current_stock = get_current_stock(farmaco_id)
    days_remaining = current_stock / daily_rate if daily_rate > 0 else float('inf')
    return int(days_remaining)
```

**API endpoint nuevo:**
```php
// routes/api.php
Route::get('/farmacos/{id}/prediccion-stock', [IaController::class, 'predecirStockout']);
```

**Frontend (nueva alerta):**
```tsx
// Alerta: "El Paracetamol 500mg se agotará en aproximadamente 8 días basado en el consumo histórico"
<Alert severity="warning" icon={<SmartToy />}>
    <strong>{farmaco.descripcion}</strong> se proyecta agotar en{' '}
    <strong>{prediccion.dias_restantes} días</strong>
    (consumo promedio: {prediccion.consumo_diario} unidades/día)
</Alert>
```

---

### 🤖 CASO 2: Sugerencias de Reposición Automática
**Complejidad:** Baja | **Impacto:** Alto | **Tiempo estimado:** 1-2 semanas

#### ¿Qué hace actualmente?
No existe funcionalidad de pedidos ni sugerencia de cantidades a reponer.

#### ¿Qué podría hacer con IA?
Basándose en el historial de salidas, el sistema puede calcular automáticamente la **cantidad óptima a pedir** al reponer stock, considerando:
- Consumo promedio de los últimos 30/60/90 días
- Variabilidad del consumo (desviación estándar)
- Stock de seguridad recomendado (ej. 2 semanas de consumo)

**Fórmula base (Economic Order Quantity + Safety Stock):**
```
Cantidad Óptima = Consumo Promedio Diario × Días de Lead Time + Stock de Seguridad
Stock de Seguridad = Z × σ_demanda × √Lead_Time
```

**Nuevo endpoint:**
```php
// GET /api/farmacos/{id}/reposicion-sugerida
public function sugerirReposicion($id): JsonResponse {
    $farmaco = Farmaco::findOrFail($id);
    $salidaService = new SalidaService();
    
    $consumoPromedio = $salidaService->calcularConsumoPromedio($id, days: 30);
    $leadTimeDias = 7; // configurable
    $stockSeguridad = $salidaService->calcularStockSeguridad($id);
    
    return response()->json([
        'farmaco_id' => $id,
        'consumo_diario_promedio' => $consumoPromedio,
        'cantidad_sugerida' => ceil($consumoPromedio * $leadTimeDias + $stockSeguridad),
        'justificacion' => "Basado en consumo de los últimos 30 días"
    ]);
}
```

---

### 🤖 CASO 3: Detección de Anomalías en Retiros
**Complejidad:** Media | **Impacto:** Muy Alto | **Tiempo estimado:** 3-4 semanas

#### ¿Qué hace actualmente?
Registra retiros pero no detecta patrones inusuales. Un retiro anormalmente alto podría pasar desapercibido.

#### ¿Qué podría hacer con IA?
Un modelo de **detección de anomalías** (Isolation Forest o Z-Score) puede identificar retiros sospechosos:
- Cantidades inusualmente altas para un medicamento controlado
- Retiros fuera del horario habitual
- Múltiples retiros del mismo fármaco por el mismo usuario en poco tiempo

```python
from sklearn.ensemble import IsolationForest
import numpy as np

def detect_anomalous_salida(salida_data: dict, historical_data: list) -> dict:
    """Detecta si una salida es anómala comparada con el historial"""
    X = np.array([[s['cantidad_salida'], s['hora_salida'], s['user_id']] 
                  for s in historical_data])
    
    clf = IsolationForest(contamination=0.1, random_state=42)
    clf.fit(X)
    
    nueva_salida = np.array([[
        salida_data['cantidad_salida'],
        salida_data['hora_salida'],
        salida_data['user_id']
    ]])
    
    score = clf.score_samples(nueva_salida)[0]
    is_anomaly = clf.predict(nueva_salida)[0] == -1
    
    return {
        'es_anomalia': bool(is_anomaly),
        'score': float(score),
        'nivel_riesgo': 'alto' if score < -0.5 else 'medio' if score < -0.3 else 'normal'
    }
```

**Impacto en el flujo de trabajo:**
- Al registrar una salida con `POST /api/salidas`, el sistema llama al microservicio de IA
- Si detecta anomalía, genera una alerta para el administrador
- El retiro se registra igualmente pero queda marcado como "requiere revisión"

---

### 🤖 CASO 4: Clasificación Inteligente de Medicamentos
**Complejidad:** Baja | **Impacto:** Medio | **Tiempo estimado:** 1 semana

#### ¿Qué hace actualmente?
Los medicamentos solo tienen `forma_farmaceutica` como categorización libre (no estructurada).

#### ¿Qué podría hacer con IA?
Un modelo de **clasificación de texto** (o incluso una API de LLM como OpenAI/Groq) puede enriquecer automáticamente la información de un medicamento al crearlo:

```php
// Al crear un nuevo fármaco, llamar a la API de clasificación
POST /api/farmacos
{
    "descripcion": "Amoxicilina 500mg",
    "dosis": "500mg",
    "forma_farmaceutica": "Cápsula"
}

// Respuesta enriquecida con IA
{
    "descripcion": "Amoxicilina 500mg",
    "clasificacion_ia": {
        "grupo_terapeutico": "Antibiótico - Penicilinas",
        "via_administracion": "Oral",
        "requiere_receta": true,
        "interacciones_comunes": ["Warfarina", "Metotrexato"],
        "condiciones_almacenamiento": "Temperatura ambiente, proteger de la humedad",
        "confianza": 0.96
    }
}
```

**Implementación con Groq (rápido y económico):**
```php
// app/Services/FarmacoClassificationService.php
use GuzzleHttp\Client;

public function classify(string $descripcion, string $dosis): array {
    $client = new Client();
    $response = $client->post('https://api.groq.com/openai/v1/chat/completions', [
        'headers' => ['Authorization' => 'Bearer ' . env('GROQ_API_KEY')],
        'json' => [
            'model' => 'llama3-8b-8192',
            'messages' => [
                ['role' => 'system', 'content' => 'Eres un experto en farmacología. Clasifica medicamentos según su grupo terapéutico, vía de administración y condiciones de almacenamiento. Responde SOLO en JSON válido.'],
                ['role' => 'user', 'content' => "Clasifica: {$descripcion} {$dosis}"]
            ],
            'response_format' => ['type' => 'json_object']
        ]
    ]);
    return json_decode($response->getBody(), true);
}
```

---

### 🤖 CASO 5: Asistente Conversacional (Chatbot Farmacéutico)
**Complejidad:** Media | **Impacto:** Muy Alto | **Tiempo estimado:** 2-3 semanas

#### ¿Qué hace actualmente?
Los usuarios deben navegar manualmente por menús para encontrar información.

#### ¿Qué podría hacer con IA?
Un chatbot integrado en el dashboard permitiría consultas en lenguaje natural:

```
Usuario: "¿Cuánto stock de Adrenalina queda en el carro de paro?"
IA: "El Carro de Paro tiene 12 ampollas de Adrenalina 1mg/mL. 
     ⚠️ Está por debajo del mínimo recomendado (15 unidades).
     La última salida fue ayer a las 14:30 por Dr. García."

Usuario: "¿Qué medicamentos vencen este mes?"
IA: "3 medicamentos vencen en marzo:
     • Morfina 10mg - vence 15/03 (3 días) 🔴
     • Diazepam 5mg - vence 22/03 (10 días) 🟠
     • Glucosa 5% - vence 28/03 (16 días) 🟡"

Usuario: "Genera un reporte de consumo de la semana"
IA: "Semana del 10 al 16 de marzo:
     Total retiros: 47 | Medicamentos distintos: 12
     Mayor consumo: Paracetamol 1g (18 retiros)
     ¿Deseas descargar el reporte en PDF?"
```

**Implementación con función calling de OpenAI:**
```typescript
// frontend/src/components/ai/ChatAssistant.tsx
const tools = [
    {
        type: "function",
        function: {
            name: "get_farmaco_stock",
            description: "Obtiene el stock actual de un medicamento",
            parameters: {
                type: "object",
                properties: {
                    nombre: { type: "string", description: "Nombre del medicamento" },
                    area: { type: "string", enum: ["botiquin", "carro", "maletin"] }
                }
            }
        }
    },
    // ... más herramientas
];
```

---

### 🤖 CASO 6: Generación Automática de Reportes
**Complejidad:** Baja-Media | **Impacto:** Alto | **Tiempo estimado:** 1-2 semanas

#### ¿Qué hace actualmente?
No existe módulo de reportes. Los datos solo se ven en tabla.

#### ¿Qué podría hacer con IA?
Un LLM puede generar **resúmenes narrativos** de los reportes de inventario, transformando datos crudos en texto comprensible para el personal no técnico:

```
Datos:
{ botiquin: 45 items, 3 vencidos, 8 stock_bajo, retiros_semana: 34 }

Reporte generado por IA:
"Durante la semana del 10 al 16 de marzo, el Botiquín de Urgencias 
registró 34 retiros de medicamentos. Se detectaron 3 medicamentos 
vencidos que requieren descarte inmediato y 8 ítems con stock 
bajo que necesitan reposición prioritaria. El consumo fue un 
15% superior a la semana anterior, principalmente en analgésicos 
y antibióticos."
```

**Nuevo endpoint:**
```php
// POST /api/reportes/generar
// Entrada: período de tiempo, área
// Salida: reporte narrativo + datos estructurados + exportación PDF
```

---

### 🤖 CASO 7: OCR para Carga de Inventario
**Complejidad:** Media-Alta | **Impacto:** Alto | **Tiempo estimado:** 3-4 semanas

#### ¿Qué hace actualmente?
La carga de nuevos medicamentos es manual, campo por campo.

#### ¿Qué podría hacer con IA?
Usando **visión computacional (OCR)**, el usuario podría fotografiar la caja/etiqueta del medicamento y el sistema extrae automáticamente:
- Nombre del medicamento
- Dosis
- Fecha de vencimiento
- Número de lote
- Laboratorio

**APIs disponibles:**
- **Google Cloud Vision API** – Excelente para OCR de texto en imágenes
- **Azure Computer Vision** – Especializado en documentos farmacéuticos
- **OpenAI GPT-4 Vision** – Puede interpretar y estructurar la información

```typescript
// frontend/src/components/farmacos/FarmacoOCRUpload.tsx
const handleImageUpload = async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const result = await apiClient.post('/api/farmacos/ocr-parse', formData);
    // Pre-poblar el formulario con los datos extraídos
    form.setValue('descripcion', result.nombre);
    form.setValue('dosis', result.dosis);
    form.setValue('fecha_vencimiento', result.fecha_vencimiento);
};
```

---

### 🤖 CASO 8: Dashboard Analítico Predictivo
**Complejidad:** Alta | **Impacto:** Muy Alto | **Tiempo estimado:** 4-6 semanas

#### ¿Qué hace actualmente?
El dashboard muestra estadísticas estáticas (total de fármacos, stock bajo, etc.).

#### ¿Qué podría hacer con IA?
Un dashboard predictivo basado en ML mostraría:

1. **Forecast de consumo** para los próximos 7/30 días por área
2. **Mapa de calor** de uso por día de la semana y hora
3. **Ranking de medicamentos críticos** con score de riesgo de desabastecimiento
4. **Alertas proactivas** antes de que ocurran los problemas
5. **Tendencias de consumo** por temporada (ej. más antipiréticos en invierno)

**Modelo base: Prophet (Facebook/Meta)**
```python
from prophet import Prophet
import pandas as pd

def forecast_stock_consumption(farmaco_id: int, salidas_historicas: list, days: int = 30):
    df = pd.DataFrame(salidas_historicas)
    df = df.rename(columns={'fecha_salida': 'ds', 'cantidad_salida': 'y'})
    df['ds'] = pd.to_datetime(df['ds'])
    df = df.groupby('ds')['y'].sum().reset_index()
    
    model = Prophet(yearly_seasonality=True, weekly_seasonality=True, daily_seasonality=False)
    model.fit(df)
    
    future = model.make_future_dataframe(periods=days)
    forecast = model.predict(future)
    
    return forecast[['ds', 'yhat', 'yhat_lower', 'yhat_upper']].tail(days).to_dict('records')
```

---

### Resumen de Casos de IA

| # | Caso de Uso | Tecnología | Complejidad | Impacto | Prioridad |
|---|-------------|-----------|-------------|---------|-----------|
| 1 | Predicción de agotamiento de stock | scikit-learn / ARIMA | 🟡 Baja | 🔴 Alto | ⭐⭐⭐⭐⭐ |
| 2 | Sugerencias de reposición automática | Fórmulas estadísticas + SQL | 🟢 Muy Baja | 🔴 Alto | ⭐⭐⭐⭐⭐ |
| 3 | Detección de anomalías en retiros | Isolation Forest | 🟡 Media | 🔴 Muy Alto | ⭐⭐⭐⭐ |
| 4 | Clasificación de medicamentos con LLM | OpenAI / Groq API | 🟢 Baja | 🟡 Medio | ⭐⭐⭐ |
| 5 | Asistente conversacional (chatbot) | OpenAI Function Calling | 🟡 Media | 🔴 Muy Alto | ⭐⭐⭐⭐ |
| 6 | Generación automática de reportes | LLM + PDF Export | 🟢 Baja | 🟡 Alto | ⭐⭐⭐⭐ |
| 7 | OCR para carga de inventario | Google Vision / GPT-4V | 🟠 Media-Alta | 🟡 Alto | ⭐⭐⭐ |
| 8 | Dashboard analítico predictivo | Prophet / ML | 🔴 Alta | 🔴 Muy Alto | ⭐⭐⭐ |

---

## 8. Roadmap de Implementación

### Fase 1: Estabilización del Código Base (4-6 semanas)
*Prerequisito para cualquier mejora significativa*

- [ ] Eliminar código duplicado con Query Scopes en `Farmaco`
- [ ] Crear constantes/Enum para nombres de área
- [ ] Implementar Form Requests para validación en controladores Web
- [ ] Agregar middleware de autorización por rol
- [ ] Corregir bug de `withErrors()` en `AreaController`
- [ ] Eliminar comentarios de debug (`dd()`)
- [ ] Crear Service Layer básico (`FarmacoService`, `SalidaService`)
- [ ] Escribir tests unitarios para reglas de negocio críticas
- [ ] Conectar acciones de tabla en frontend (Ver / Editar)
- [ ] Implementar manejo de error 401 (token expirado) en frontend
- [ ] Sincronizar tipos TypeScript con API real del backend

### Fase 2: Mejoras de UX e Interfaz (4-6 semanas)
*Incrementar la usabilidad para el personal médico*

- [ ] Implementar páginas faltantes del sidebar (fármacos, alertas, reportes)
- [ ] Crear página de detalle de fármaco (`/dashboard/farmacos/[id]`)
- [ ] Agregar gráficos al dashboard (Recharts: stocks, tendencias, distribución por área)
- [ ] Diseño responsivo para tablets y móviles
- [ ] Panel de alertas visual con código de colores
- [ ] Flujo mejorado de registro de salidas (autocompletado, confirmación visual)
- [ ] Agregar modo oscuro
- [ ] Implementar notificaciones de alertas al iniciar sesión
- [ ] Sistema de auditoría (Spatie ActivityLog)
- [ ] Módulo de reportes básico (generación de PDF)

### Fase 3: Inteligencia Artificial Básica (4-6 semanas)
*Primeras capacidades de IA con alto impacto y baja complejidad*

- [ ] **IA #2**: Cálculo de sugerencias de reposición (estadístico, sin ML externo)
- [ ] **IA #1**: Predicción de días hasta agotamiento de stock (regresión simple)
- [ ] **IA #4**: Integración con Groq/OpenAI para clasificación de medicamentos al crear
- [ ] **IA #6**: Generación de resúmenes narrativos de reportes con LLM
- [ ] Configurar variables de entorno para API keys de IA
- [ ] Crear microservicio Python (FastAPI) para modelos ML o integrar via Guzzle

### Fase 4: Inteligencia Artificial Avanzada (6-10 semanas)
*Funcionalidades de IA complejas pero de alto valor*

- [ ] **IA #3**: Detección de anomalías en retiros (Isolation Forest)
- [ ] **IA #5**: Asistente conversacional / chatbot en el dashboard
- [ ] **IA #7**: OCR para carga de inventario (fotografía de etiqueta)
- [ ] **IA #8**: Dashboard predictivo con Prophet / ARIMA
- [ ] Entrenamiento con datos históricos propios
- [ ] Sistema de alertas proactivas basado en predicciones
- [ ] Integración de notificaciones por email/WhatsApp para alertas críticas

### Fase 5: Escalabilidad y Calidad (Ongoing)
*Preparar el sistema para crecer y mantenerse*

- [ ] Implementar Redis para caché de queries costosas
- [ ] Agregar colas de trabajo (Laravel Queue) para reportes y notificaciones
- [ ] Cobertura de tests al 80%+
- [ ] Implementar CI/CD (GitHub Actions)
- [ ] Dockerizar la aplicación
- [ ] Documentación de API con Swagger/OpenAPI
- [ ] Seguridad: migrar token de localStorage a httpOnly cookies

---

## 9. Resumen de Prioridades

### Correcciones Inmediatas (bugs/seguridad)

```
🔴 URGENTE:
1. Agregar validación en controladores Web (FarmacoController, AreaController)
2. Agregar middleware de autorización por rol en la API
3. Corregir bug withErrors() en AreaController → debe ser with('success', ...)
4. Eliminar comentarios dd() de producción
5. Conectar acciones de tabla (Ver/Editar) en FarmacosTable.tsx
```

### Mejoras de Alta Prioridad (código y UX)

```
🟠 ALTA PRIORIDAD:
1. Crear Query Scopes en Farmaco para eliminar código duplicado
2. Crear Enum/Constantes para nombres de área hard-codeados
3. Implementar páginas faltantes del sidebar (especialmente farmacos y alertas)
4. Agregar gráficos al dashboard (Recharts)
5. Sistema de alertas visual con código de colores
6. Panel de alertas activas al cargar el dashboard
```

### Integraciones de IA Recomendadas por Inicio

```
🤖 INICIAR CON IA:
1. Sugerencias de reposición (baja complejidad, alto valor, no requiere ML externo)
2. Clasificación de medicamentos con Groq/OpenAI (integración simple de API)
3. Generación de reportes narrativos con LLM (impacto inmediato en comunicación)
4. Predicción de días hasta agotamiento (regresión simple sobre historial de salidas)
```

---

## Apéndice: Dependencias Sugeridas

### Backend (PHP/Laravel)
```json
{
    "require": {
        "spatie/laravel-activitylog": "^4.7",
        "barryvdh/laravel-dompdf": "^2.0",
        "guzzlehttp/guzzle": "^7.2"
    },
    "require-dev": {
        "pestphp/pest": "^2.0",
        "pestphp/pest-plugin-laravel": "^2.0"
    }
}
```

### Frontend (Node.js/React)
```json
{
    "dependencies": {
        "recharts": "^2.12.0",
        "openai": "^4.0.0",
        "zustand": "^4.5.0",
        "jspdf": "^2.5.0",
        "jspdf-autotable": "^3.8.0"
    }
}
```

### Microservicio de IA (Python/FastAPI) - Nuevo componente
```
fastapi==0.111.0
uvicorn==0.30.0
scikit-learn==1.5.0
pandas==2.2.0
prophet==1.1.5
numpy==1.26.0
```

---

*Este análisis fue generado automáticamente mediante revisión estática del código fuente y documentación del proyecto Farm-U. Las estimaciones de tiempo son aproximadas y dependen de la disponibilidad del equipo de desarrollo.*
