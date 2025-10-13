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

    // Métodos del dashboard
    async getDashboard() {
        return this.request("/dashboard");
    }

    async getDashboardStatistics() {
        return this.request("/dashboard/statistics");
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

#### Dashboard

-   `GET /dashboard` - Datos completos del dashboard
-   `GET /dashboard/statistics` - Estadísticas resumidas

## Instalación de Dependencias React Native

```bash
npm install @react-native-async-storage/async-storage
# Para navegación
npm install @react-navigation/native @react-navigation/stack
```

### 4. Dashboard Screen

```javascript
import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Alert,
    RefreshControl,
} from "react-native";
import ApiService from "./api";

const DashboardScreen = ({ navigation }) => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const response = await ApiService.getDashboard();
            if (response.success) {
                setDashboardData(response.data);
            }
        } catch (error) {
            Alert.alert(
                "Error",
                "No se pudieron cargar los datos del dashboard"
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadDashboard();
    };

    const navigateToArea = (area, data) => {
        navigation.navigate("AreaDetail", { area, data });
    };

    if (loading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Text>Cargando dashboard...</Text>
            </View>
        );
    }

    const { estadisticas, botiquin, carro, maletin, stock_bajo } =
        dashboardData || {};

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: "#f5f5f5" }}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            {/* Estadísticas generales */}
            <View
                style={{
                    margin: 15,
                    padding: 15,
                    backgroundColor: "white",
                    borderRadius: 10,
                    elevation: 2,
                }}
            >
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "bold",
                        marginBottom: 10,
                    }}
                >
                    Resumen General
                </Text>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}
                >
                    <View style={{ alignItems: "center" }}>
                        <Text
                            style={{
                                fontSize: 24,
                                fontWeight: "bold",
                                color: "#007bff",
                            }}
                        >
                            {estadisticas?.total_farmacos || 0}
                        </Text>
                        <Text>Total Fármacos</Text>
                    </View>
                    <View style={{ alignItems: "center" }}>
                        <Text
                            style={{
                                fontSize: 24,
                                fontWeight: "bold",
                                color:
                                    estadisticas?.total_stock_bajo > 0
                                        ? "#dc3545"
                                        : "#28a745",
                            }}
                        >
                            {estadisticas?.total_stock_bajo || 0}
                        </Text>
                        <Text>Stock Bajo</Text>
                    </View>
                    <View style={{ alignItems: "center" }}>
                        <Text
                            style={{
                                fontSize: 24,
                                fontWeight: "bold",
                                color:
                                    estadisticas?.porcentaje_stock_bajo > 20
                                        ? "#dc3545"
                                        : "#28a745",
                            }}
                        >
                            {estadisticas?.porcentaje_stock_bajo || 0}%
                        </Text>
                        <Text>% Stock Bajo</Text>
                    </View>
                </View>
            </View>

            {/* Áreas */}
            <View style={{ margin: 15 }}>
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: "bold",
                        marginBottom: 10,
                    }}
                >
                    Áreas
                </Text>

                {/* Botiquín */}
                <TouchableOpacity
                    onPress={() =>
                        navigateToArea("Botiquín Urgencias", botiquin)
                    }
                    style={{
                        backgroundColor: "white",
                        padding: 15,
                        borderRadius: 10,
                        marginBottom: 10,
                        elevation: 2,
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <View>
                        <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                            Botiquín Urgencias
                        </Text>
                        <Text style={{ color: "#666" }}>
                            {estadisticas?.total_botiquin || 0} fármacos
                        </Text>
                    </View>
                    <Text style={{ fontSize: 18 }}>📦</Text>
                </TouchableOpacity>

                {/* Carro */}
                <TouchableOpacity
                    onPress={() => navigateToArea("Carro de Paro", carro)}
                    style={{
                        backgroundColor: "white",
                        padding: 15,
                        borderRadius: 10,
                        marginBottom: 10,
                        elevation: 2,
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <View>
                        <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                            Carro de Paro Urgencias
                        </Text>
                        <Text style={{ color: "#666" }}>
                            {estadisticas?.total_carro || 0} fármacos
                        </Text>
                    </View>
                    <Text style={{ fontSize: 18 }}>🚨</Text>
                </TouchableOpacity>

                {/* Maletín */}
                <TouchableOpacity
                    onPress={() => navigateToArea("Maletín Urgencias", maletin)}
                    style={{
                        backgroundColor: "white",
                        padding: 15,
                        borderRadius: 10,
                        marginBottom: 10,
                        elevation: 2,
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <View>
                        <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                            Maletín Urgencias
                        </Text>
                        <Text style={{ color: "#666" }}>
                            {estadisticas?.total_maletin || 0} fármacos
                        </Text>
                    </View>
                    <Text style={{ fontSize: 18 }}>💼</Text>
                </TouchableOpacity>
            </View>

            {/* Stock Bajo */}
            {stock_bajo && stock_bajo.length > 0 && (
                <View
                    style={{
                        margin: 15,
                        padding: 15,
                        backgroundColor: "#fff3cd",
                        borderRadius: 10,
                        borderLeftWidth: 4,
                        borderLeftColor: "#ffc107",
                    }}
                >
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: "bold",
                            marginBottom: 10,
                            color: "#856404",
                        }}
                    >
                        ⚠️ Fármacos con Stock Bajo ({stock_bajo.length})
                    </Text>
                    {stock_bajo.slice(0, 5).map((farmaco) => (
                        <View
                            key={farmaco.id}
                            style={{
                                paddingVertical: 5,
                                borderBottomWidth: 1,
                                borderBottomColor: "#dee2e6",
                            }}
                        >
                            <Text style={{ fontWeight: "bold" }}>
                                {farmaco.descripcion}
                            </Text>
                            <Text style={{ color: "#6c757d" }}>
                                Stock: {farmaco.stock_fisico}/
                                {farmaco.stock_maximo}
                            </Text>
                        </View>
                    ))}
                    {stock_bajo.length > 5 && (
                        <TouchableOpacity
                            onPress={() =>
                                navigation.navigate("StockBajo", {
                                    farmacos: stock_bajo,
                                })
                            }
                            style={{ marginTop: 10 }}
                        >
                            <Text
                                style={{
                                    color: "#007bff",
                                    textAlign: "center",
                                }}
                            >
                                Ver todos ({stock_bajo.length - 5} más)
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>
            )}
        </ScrollView>
    );
};

export default DashboardScreen;
```

### 5. Componente de Estadísticas Rápidas

```javascript
import React, { useState, useEffect } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import ApiService from "./api";

const StatisticsWidget = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStatistics();
    }, []);

    const loadStatistics = async () => {
        try {
            const response = await ApiService.getDashboardStatistics();
            if (response.success) {
                setStats(response.data);
            }
        } catch (error) {
            console.error("Error loading statistics:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <ActivityIndicator size="small" color="#007bff" />;
    }

    if (!stats) return null;

    return (
        <View
            style={{
                flexDirection: "row",
                justifyContent: "space-around",
                backgroundColor: "white",
                padding: 15,
                margin: 10,
                borderRadius: 10,
                elevation: 2,
            }}
        >
            <View style={{ alignItems: "center" }}>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "bold",
                        color: "#007bff",
                    }}
                >
                    {stats.total_farmacos}
                </Text>
                <Text style={{ fontSize: 12 }}>Total</Text>
            </View>
            <View style={{ alignItems: "center" }}>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "bold",
                        color: stats.stock_bajo > 0 ? "#dc3545" : "#28a745",
                    }}
                >
                    {stats.stock_bajo}
                </Text>
                <Text style={{ fontSize: 12 }}>Stock Bajo</Text>
            </View>
            <View style={{ alignItems: "center" }}>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "bold",
                        color: "#6f42c1",
                    }}
                >
                    {stats.areas.botiquin}
                </Text>
                <Text style={{ fontSize: 12 }}>Botiquín</Text>
            </View>
        </View>
    );
};

export default StatisticsWidget;
```

## Respuestas de la API

### GET /api/dashboard

```json
{
    "success": true,
    "message": "Dashboard data retrieved successfully",
    "data": {
        "botiquin": [
            {
                "id": 1,
                "descripcion": "Paracetamol 500mg",
                "dosis": "500mg",
                "forma_farmaceutica": "Tableta",
                "stock_fisico": 45,
                "stock_maximo": 100,
                "fecha_vencimiento": "2024-12-31",
                "controlado": false,
                "areas": [
                    {
                        "id": 1,
                        "nombre_area": "botiquín urgencias"
                    }
                ]
            }
        ],
        "carro": [...],
        "maletin": [...],
        "stock_bajo": [...],
        "estadisticas": {
            "total_farmacos": 176,
            "total_botiquin": 25,
            "total_carro": 18,
            "total_maletin": 12,
            "total_stock_bajo": 23,
            "porcentaje_stock_bajo": 13.07
        }
    }
}
```

### GET /api/dashboard/statistics

```json
{
    "success": true,
    "message": "Statistics retrieved successfully",
    "data": {
        "total_farmacos": 176,
        "stock_bajo": 23,
        "porcentaje_stock_bajo": 13.07,
        "areas": {
            "botiquin": 25,
            "carro": 18,
            "maletin": 12
        }
    }
}
```

## Configuración para desarrollo

Para usar en desarrollo local, asegúrate de:

1. Usar la IP de tu computadora en lugar de localhost
2. Ejemplo: `http://192.168.1.100:8000/api`
3. Verificar que el servidor Laravel esté corriendo
4. Configurar CORS apropiadamente (ya incluido en el código)
