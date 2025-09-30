# Farm-U API - Ejemplos para React Native

## Configuración Base

```javascript
// api.js
const API_BASE_URL = "http://tu-dominio.com/api"; // Cambiar por tu URL
// Para desarrollo local: 'http://localhost:8000/api' o 'http://192.168.1.xxx:8000/api'

class ApiService {
    constructor() {
        this.baseURL = API_BASE_URL;
        this.token = null;
    }

    setToken(token) {
        this.token = token;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                ...(this.token && { Authorization: `Bearer ${this.token}` }),
            },
            ...options,
        };

        if (config.body && typeof config.body !== "string") {
            config.body = JSON.stringify(config.body);
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Error en la petición");
            }

            return data;
        } catch (error) {
            console.error("API Error:", error);
            throw error;
        }
    }

    // Métodos de autenticación
    async login(email, password) {
        const response = await this.request("/auth/login", {
            method: "POST",
            body: { email, password },
        });

        if (response.success) {
            this.setToken(response.data.token);
            // Guardar token en AsyncStorage
            await AsyncStorage.setItem("auth_token", response.data.token);
        }

        return response;
    }

    async register(userData) {
        return this.request("/auth/register", {
            method: "POST",
            body: userData,
        });
    }

    async logout() {
        const response = await this.request("/auth/logout", {
            method: "POST",
        });

        this.setToken(null);
        await AsyncStorage.removeItem("auth_token");

        return response;
    }

    async getProfile() {
        return this.request("/auth/me");
    }

    // Métodos de fármacos
    async getFarmacos() {
        return this.request("/farmacos");
    }

    async getFarmaco(id) {
        return this.request(`/farmacos/${id}`);
    }

    async createFarmaco(farmacoData) {
        return this.request("/farmacos", {
            method: "POST",
            body: farmacoData,
        });
    }

    async updateFarmaco(id, farmacoData) {
        return this.request(`/farmacos/${id}`, {
            method: "PUT",
            body: farmacoData,
        });
    }

    async deleteFarmaco(id) {
        return this.request(`/farmacos/${id}`, {
            method: "DELETE",
        });
    }

    async getFarmacosByArea(areaId) {
        return this.request(`/farmacos/area/${areaId}`);
    }

    // Métodos de áreas
    async getAreas() {
        return this.request("/areas");
    }

    async getBotiquinList() {
        return this.request("/areas/botiquin/list");
    }

    async getCarroList() {
        return this.request("/areas/carro/list");
    }

    async getMaletinList() {
        return this.request("/areas/maletin/list");
    }

    // Métodos de salidas
    async getSalidas() {
        return this.request("/salidas");
    }

    async createSalida(salidaData) {
        return this.request("/salidas", {
            method: "POST",
            body: salidaData,
        });
    }

    async getUserSalidas() {
        return this.request("/salidas/user/me");
    }

    async getSalidasByDateRange(fechaInicio, fechaFin) {
        return this.request(
            `/salidas/date-range?fecha_inicio=${fechaInicio}&fecha_fin=${fechaFin}`
        );
    }
}

export default new ApiService();
```

## Ejemplos de Uso en Componentes React Native

### 1. Login Component

```javascript
import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, Alert } from "react-native";
import ApiService from "./api";

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Por favor ingresa email y contraseña");
            return;
        }

        setLoading(true);
        try {
            const response = await ApiService.login(email, password);

            if (response.success) {
                Alert.alert("Éxito", "Inicio de sesión exitoso");
                navigation.navigate("Home");
            }
        } catch (error) {
            Alert.alert("Error", error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Contraseña"
                value={password}
                onChangeText={setPassword}
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
                secureTextEntry
            />
            <TouchableOpacity
                onPress={handleLogin}
                disabled={loading}
                style={{
                    backgroundColor: "#007bff",
                    padding: 15,
                    alignItems: "center",
                }}
            >
                <Text style={{ color: "white" }}>
                    {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
                </Text>
            </TouchableOpacity>
        </View>
    );
};
```

### 2. Lista de Fármacos

```javascript
import React, { useState, useEffect } from "react";
import { View, FlatList, Text, TouchableOpacity, Alert } from "react-native";
import ApiService from "./api";

const FarmacosScreen = () => {
    const [farmacos, setFarmacos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadFarmacos();
    }, []);

    const loadFarmacos = async () => {
        try {
            const response = await ApiService.getFarmacos();
            if (response.success) {
                setFarmacos(response.data);
            }
        } catch (error) {
            Alert.alert("Error", "No se pudieron cargar los fármacos");
        } finally {
            setLoading(false);
        }
    };

    const renderFarmaco = ({ item }) => (
        <View
            style={{
                padding: 15,
                borderBottomWidth: 1,
                borderBottomColor: "#eee",
            }}
        >
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                {item.descripcion}
            </Text>
            <Text>Dosis: {item.dosis}</Text>
            <Text>Forma: {item.forma_farmaceutica}</Text>
            <Text>
                Stock: {item.stock_fisico}/{item.stock_maximo}
            </Text>
            <Text>Vencimiento: {item.fecha_vencimiento}</Text>
            {item.controlado && (
                <Text style={{ color: "red" }}>CONTROLADO</Text>
            )}
        </View>
    );

    if (loading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Text>Cargando fármacos...</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={farmacos}
                renderItem={renderFarmaco}
                keyExtractor={(item) => item.id.toString()}
                onRefresh={loadFarmacos}
                refreshing={loading}
            />
        </View>
    );
};
```

### 3. Registrar Salida

```javascript
import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, Alert } from "react-native";
import ApiService from "./api";

const RegistrarSalidaScreen = ({ route, navigation }) => {
    const { farmaco } = route.params;
    const [cantidad, setCantidad] = useState("");
    const [observaciones, setObservaciones] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegistrarSalida = async () => {
        if (!cantidad || parseInt(cantidad) <= 0) {
            Alert.alert("Error", "Ingresa una cantidad válida");
            return;
        }

        setLoading(true);
        try {
            const response = await ApiService.createSalida({
                farmaco_id: farmaco.id,
                cantidad_salida: parseInt(cantidad),
                observaciones: observaciones || null,
            });

            if (response.success) {
                Alert.alert("Éxito", "Salida registrada correctamente", [
                    { text: "OK", onPress: () => navigation.goBack() },
                ]);
            }
        } catch (error) {
            Alert.alert("Error", error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18, marginBottom: 10 }}>
                Registrar salida para: {farmaco.descripcion}
            </Text>
            <Text style={{ marginBottom: 10 }}>
                Stock disponible: {farmaco.stock_fisico}
            </Text>

            <TextInput
                placeholder="Cantidad"
                value={cantidad}
                onChangeText={setCantidad}
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
                keyboardType="numeric"
            />

            <TextInput
                placeholder="Observaciones (opcional)"
                value={observaciones}
                onChangeText={setObservaciones}
                style={{
                    borderWidth: 1,
                    padding: 10,
                    marginBottom: 10,
                    height: 80,
                }}
                multiline
                textAlignVertical="top"
            />

            <TouchableOpacity
                onPress={handleRegistrarSalida}
                disabled={loading}
                style={{
                    backgroundColor: "#28a745",
                    padding: 15,
                    alignItems: "center",
                }}
            >
                <Text style={{ color: "white" }}>
                    {loading ? "Registrando..." : "Registrar Salida"}
                </Text>
            </TouchableOpacity>
        </View>
    );
};
```

## URLs de la API

### Base URL

```
http://tu-dominio.com/api
```

### Endpoints Principales

#### Autenticación

-   `POST /auth/login` - Iniciar sesión
-   `POST /auth/register` - Registrar usuario
-   `GET /auth/me` - Perfil del usuario
-   `POST /auth/logout` - Cerrar sesión

#### Fármacos

-   `GET /farmacos` - Listar fármacos
-   `POST /farmacos` - Crear fármaco
-   `GET /farmacos/{id}` - Obtener fármaco
-   `PUT /farmacos/{id}` - Actualizar fármaco
-   `DELETE /farmacos/{id}` - Eliminar fármaco

#### Áreas

-   `GET /areas` - Listar áreas
-   `GET /areas/botiquin/list` - Fármacos del botiquín
-   `GET /areas/carro/list` - Fármacos del carro
-   `GET /areas/maletin/list` - Fármacos del maletín

#### Salidas

-   `GET /salidas` - Listar salidas
-   `POST /salidas` - Registrar salida
-   `GET /salidas/user/me` - Salidas del usuario

## Instalación de Dependencias React Native

```bash
npm install @react-native-async-storage/async-storage
# Para navegación
npm install @react-navigation/native @react-navigation/stack
```

## Configuración para desarrollo

Para usar en desarrollo local, asegúrate de:

1. Usar la IP de tu computadora en lugar de localhost
2. Ejemplo: `http://192.168.1.100:8000/api`
3. Verificar que el servidor Laravel esté corriendo
4. Configurar CORS apropiadamente (ya incluido en el código)
