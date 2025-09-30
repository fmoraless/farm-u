"use client";

import { Box, Typography, Card, CardContent } from "@mui/material";
import {
    TrendingUp,
    Inventory,
    Warning,
    LocalPharmacy,
    AttachMoney,
} from "@mui/icons-material";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import AlmacenCard from "@/components/dashboard/AlmacenCard";
import FarmacosTable from "@/components/dashboard/FarmacosTable";
import { Almacen, FarmacoResumen } from "@/types/dashboard";

// Datos de ejemplo - en producción vendrían de la API
const almacenesData: Almacen[] = [
    {
        id: 1,
        nombre: "Botiquín Principal",
        tipo: "botiquin",
        total_farmacos: 156,
        stock_maximo: 200,
        stock_fisico: 187,
        ubicacion: "Planta Baja - Ala Este",
    },
    {
        id: 2,
        nombre: "Carro Urgencias UCI",
        tipo: "carro_urgencias",
        total_farmacos: 89,
        stock_maximo: 100,
        stock_fisico: 92,
        ubicacion: "UCI - Sala 1",
    },
    {
        id: 3,
        nombre: "Maletín Emergencias",
        tipo: "maletin_urgencias",
        total_farmacos: 45,
        stock_maximo: 50,
        stock_fisico: 38,
        ubicacion: "Móvil",
    },
];

const farmacosData: FarmacoResumen[] = [
    {
        id: 1,
        nombre: "Paracetamol 500mg",
        codigo: "PAR-500",
        categoria: "Analgésicos",
        stock_actual: 25,
        stock_minimo: 50,
        stock_maximo: 200,
        area: "Botiquín Principal",
        cantidad_reponer: 25,
        precio_unitario: 0.15,
    },
    {
        id: 2,
        nombre: "Ibuprofeno 400mg",
        codigo: "IBU-400",
        categoria: "Antiinflamatorios",
        stock_actual: 80,
        stock_minimo: 30,
        stock_maximo: 150,
        area: "Botiquín Principal",
        cantidad_reponer: 0,
        precio_unitario: 0.25,
    },
    {
        id: 3,
        nombre: "Amoxicilina 500mg",
        codigo: "AMO-500",
        categoria: "Antibióticos",
        stock_actual: 15,
        stock_minimo: 25,
        stock_maximo: 100,
        area: "Carro Urgencias UCI",
        cantidad_reponer: 10,
        precio_unitario: 0.85,
    },
    {
        id: 4,
        nombre: "Suero Fisiológico 250ml",
        codigo: "SUE-250",
        categoria: "Soluciones",
        stock_actual: 45,
        stock_minimo: 20,
        stock_maximo: 80,
        area: "Maletín Emergencias",
        cantidad_reponer: 0,
        precio_unitario: 2.5,
    },
    {
        id: 5,
        nombre: "Insulina Rápida",
        codigo: "INS-RAP",
        categoria: "Hormonas",
        stock_actual: 8,
        stock_minimo: 15,
        stock_maximo: 40,
        area: "Botiquín Principal",
        cantidad_reponer: 7,
        precio_unitario: 25.0,
    },
];

const statsData = [
    {
        title: "Total Fármacos",
        value: "290",
        icon: LocalPharmacy,
        color: "primary.main",
        change: "+5.2%",
    },
    {
        title: "Almacenes Activos",
        value: "3",
        icon: Inventory,
        color: "success.main",
        change: "+0%",
    },
    {
        title: "Alertas de Stock",
        value: "12",
        icon: Warning,
        color: "warning.main",
        change: "+2",
    },
    {
        title: "Movimientos Hoy",
        value: "47",
        icon: TrendingUp,
        color: "info.main",
        change: "+18.1%",
    },
    {
        title: "Valor Inventario",
        value: "$8,450",
        icon: AttachMoney,
        color: "secondary.main",
        change: "+3.2%",
    },
];

export default function DashboardPage() {
    const { user, isLoading, isAuthenticated } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push("/login");
        }
    }, [isLoading, isAuthenticated, router]);

    if (isLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "100vh",
                }}
            >
                <Typography variant="h6">Cargando...</Typography>
            </Box>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    return (
        <DashboardLayout>
            <Box>
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        Bienvenido, {user?.name}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Panel de control - Sistema de Gestión Farmacéutica
                    </Typography>
                </Box>

                {/* Stats Cards */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: 3,
                        mb: 4,
                    }}
                >
                    {statsData.map((stat, index) => (
                        <Card
                            key={index}
                            sx={{
                                height: "100%",
                                transition: "transform 0.2s",
                                "&:hover": { transform: "translateY(-2px)" },
                            }}
                        >
                            <CardContent sx={{ p: 3 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        mb: 2,
                                    }}
                                >
                                    <stat.icon
                                        sx={{ color: stat.color, fontSize: 32 }}
                                    />
                                    <Typography
                                        variant="caption"
                                        color="success.main"
                                        fontWeight="medium"
                                    >
                                        {stat.change}
                                    </Typography>
                                </Box>
                                <Typography
                                    variant="h4"
                                    fontWeight="bold"
                                    gutterBottom
                                >
                                    {stat.value}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {stat.title}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </Box>

                {/* Almacenes Section */}
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                        Almacenes
                    </Typography>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 3 }}
                    >
                        Estado actual de los almacenes y control de inventario
                    </Typography>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(300px, 1fr))",
                            gap: 3,
                        }}
                    >
                        {almacenesData.map((almacen) => (
                            <Box key={almacen.id}>
                                <AlmacenCard almacen={almacen} />
                            </Box>
                        ))}
                    </Box>
                </Box>

                {/* Farmacos Table */}
                <Box>
                    <FarmacosTable data={farmacosData} />
                </Box>
            </Box>
        </DashboardLayout>
    );
}
