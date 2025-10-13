# Farm-U API - Guía de Pruebas con Postman

## 🚀 Usuarios de Prueba Creados

### Usuario Regular

-   **Email:** `test@farm-u.com`
-   **Password:** `password123`
-   **Tipo:** User

### Usuario Administrador

-   **Email:** `admin@farm-u.com`
-   **Password:** `admin123`
-   **Tipo:** Admin

## 📋 Configuración de Postman

### 1. URL Base

```
http://localhost:8000/api
```

### 2. Variables de Entorno (Environment)

Crea un nuevo Environment en Postman con estas variables:

-   `base_url`: `http://localhost:8000/api`
-   `token`: (se llenará automáticamente después del login)

## 🔐 Autenticación

### Login

```
POST {{base_url}}/auth/login

Headers:
Content-Type: application/json
Accept: application/json

Body (JSON):
{
    "email": "test@farm-u.com",
    "password": "password123"
}
```

**Script para guardar el token automáticamente:**

```javascript
// Tests tab en Postman
if (pm.response.code === 200) {
    const response = pm.response.json();
    if (response.success && response.data.token) {
        pm.environment.set("token", response.data.token);
        console.log("Token guardado:", response.data.token);
    }
}
```

### Registro

```
POST {{base_url}}/auth/register

Headers:
Content-Type: application/json
Accept: application/json

Body (JSON):
{
    "name": "Nuevo",
    "apellido_p": "Usuario",
    "email": "nuevo@farm-u.com",
    "rut": "98765432-1",
    "password": "password123",
    "password_confirmation": "password123"
}
```

## 📚 Endpoints Principales

### Obtener Perfil del Usuario

```
GET {{base_url}}/auth/me

Headers:
Authorization: Bearer {{token}}
Accept: application/json
```

### Listar Fármacos

```
GET {{base_url}}/farmacos

Headers:
Authorization: Bearer {{token}}
Accept: application/json
```

### Crear Fármaco

```
POST {{base_url}}/farmacos

Headers:
Authorization: Bearer {{token}}
Content-Type: application/json
Accept: application/json

Body (JSON):
{
    "descripcion": "Paracetamol 500mg",
    "forma_farmaceutica": "Tableta",
    "dosis": "500mg",
    "stock_fisico": 100,
    "stock_maximo": 200,
    "fecha_vencimiento": "2024-12-31",
    "controlado": false
}
```

### Obtener Fármacos del Botiquín

```
GET {{base_url}}/areas/botiquin/list

Headers:
Authorization: Bearer {{token}}
Accept: application/json
```

### Registrar Salida

```
POST {{base_url}}/salidas

Headers:
Authorization: Bearer {{token}}
Content-Type: application/json
Accept: application/json

Body (JSON):
{
    "farmaco_id": 1,
    "cantidad_salida": 5,
    "observaciones": "Salida para emergencia"
}
```

### Obtener Salidas del Usuario

```
GET {{base_url}}/salidas/user/me

Headers:
Authorization: Bearer {{token}}
Accept: application/json
```

## 🔄 Colección de Postman (Importar)

Crea una nueva colección e importa estas requests:

```json
{
    "info": {
        "name": "Farm-U API",
        "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
    },
    "auth": {
        "type": "bearer",
        "bearer": [
            {
                "key": "token",
                "value": "{{token}}",
                "type": "string"
            }
        ]
    },
    "item": [
        {
            "name": "Auth",
            "item": [
                {
                    "name": "Login",
                    "request": {
                        "method": "POST",
                        "header": [
                            {
                                "key": "Accept",
                                "value": "application/json"
                            }
                        ],
                        "body": {
                            "mode": "raw",
                            "raw": "{\n    \"email\": \"test@farm-u.com\",\n    \"password\": \"password123\"\n}",
                            "options": {
                                "raw": {
                                    "language": "json"
                                }
                            }
                        },
                        "url": {
                            "raw": "{{base_url}}/auth/login",
                            "host": ["{{base_url}}"],
                            "path": ["auth", "login"]
                        }
                    }
                },
                {
                    "name": "Get Profile",
                    "request": {
                        "method": "GET",
                        "header": [
                            {
                                "key": "Accept",
                                "value": "application/json"
                            }
                        ],
                        "url": {
                            "raw": "{{base_url}}/auth/me",
                            "host": ["{{base_url}}"],
                            "path": ["auth", "me"]
                        }
                    }
                }
            ]
        },
        {
            "name": "Farmacos",
            "item": [
                {
                    "name": "Get All Farmacos",
                    "request": {
                        "method": "GET",
                        "header": [
                            {
                                "key": "Accept",
                                "value": "application/json"
                            }
                        ],
                        "url": {
                            "raw": "{{base_url}}/farmacos",
                            "host": ["{{base_url}}"],
                            "path": ["farmacos"]
                        }
                    }
                }
            ]
        }
    ]
}
```

## 🛠️ Comandos Útiles

### Crear más usuarios de prueba

```bash
# Usuario regular personalizado
php artisan user:create-test --email=usuario@test.com --password=123456 --name=Juan --apellido=Pérez

# Usuario administrador
php artisan user:create-test --email=admin@test.com --password=admin123 --name=Admin --apellido=Sistema --admin
```

### Verificar el servidor

```bash
php artisan serve --host=0.0.0.0 --port=8000
```

## ✅ Respuestas Esperadas

### Login Exitoso

```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "user": {
            "id": 1,
            "name": "Usuario",
            "apellido_p": "Prueba",
            "email": "test@farm-u.com",
            "rut": "12345678-9"
        },
        "token": "1|abcd1234...",
        "token_type": "Bearer"
    }
}
```

### Error de Autenticación

```json
{
    "success": false,
    "message": "Invalid credentials"
}
```

### Fármaco Creado

```json
{
    "success": true,
    "message": "Farmaco created successfully",
    "data": {
        "id": 1,
        "descripcion": "Paracetamol 500mg",
        "forma_farmaceutica": "Tableta",
        "dosis": "500mg",
        "stock_fisico": 100,
        "stock_maximo": 200,
        "fecha_vencimiento": "2024-12-31",
        "controlado": false,
        "areas": []
    }
}
```

## 🚨 Errores Comunes

1. **Token no válido**: Asegúrate de incluir `Bearer ` antes del token
2. **CORS errors**: Usa `Accept: application/json` en los headers
3. **Validation errors**: Revisa que todos los campos requeridos estén presentes
4. **Server not running**: Verifica que Laravel esté corriendo en puerto 8000
