"use client";

import {
    Card,
    CardContent,
    Typography,
    Box,
    Button,
    Chip,
    LinearProgress,
} from "@mui/material";
import {
    LocalPharmacy,
    LocalHospital,
    MedicalServices,
    Info,
} from "@mui/icons-material";
import { Almacen } from "@/types/dashboard";

interface AlmacenCardProps {
    almacen: Almacen;
}

export default function AlmacenCard({ almacen }: AlmacenCardProps) {
    const getIcon = () => {
        switch (almacen.tipo) {
            case "botiquin":
                return (
                    <LocalPharmacy
                        sx={{ fontSize: 40, color: "primary.main" }}
                    />
                );
            case "carro_urgencias":
                return (
                    <LocalHospital sx={{ fontSize: 40, color: "error.main" }} />
                );
            case "maletin_urgencias":
                return (
                    <MedicalServices
                        sx={{ fontSize: 40, color: "warning.main" }}
                    />
                );
            default:
                return (
                    <LocalPharmacy
                        sx={{ fontSize: 40, color: "primary.main" }}
                    />
                );
        }
    };

    const getTypeLabel = () => {
        switch (almacen.tipo) {
            case "botiquin":
                return "Botiquín";
            case "carro_urgencias":
                return "Carro de Urgencias";
            case "maletin_urgencias":
                return "Maletín de Urgencias";
            default:
                return "Almacén";
        }
    };

    const getTypeColor = (): "primary" | "error" | "warning" | "default" => {
        switch (almacen.tipo) {
            case "botiquin":
                return "primary";
            case "carro_urgencias":
                return "error";
            case "maletin_urgencias":
                return "warning";
            default:
                return "default";
        }
    };

    const stockPercentage = (almacen.stock_fisico / almacen.stock_maximo) * 100;
    const stockColor =
        stockPercentage > 70
            ? "success"
            : stockPercentage > 30
            ? "warning"
            : "error";

    return (
        <Card
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition:
                    "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: (theme) => theme.shadows[8],
                },
            }}
        >
            <CardContent sx={{ flexGrow: 1, p: 3 }}>
                {/* Header */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        mb: 2,
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        {getIcon()}
                        <Box>
                            <Typography variant="h6" fontWeight="bold">
                                {almacen.nombre}
                            </Typography>
                            <Chip
                                label={getTypeLabel()}
                                color={getTypeColor()}
                                size="small"
                                variant="outlined"
                            />
                        </Box>
                    </Box>
                </Box>

                {/* Stats */}
                <Box sx={{ mb: 3 }}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 1,
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            Fármacos
                        </Typography>
                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            color="primary.main"
                        >
                            {almacen.total_farmacos}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 1,
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            Stock Físico
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                            {almacen.stock_fisico}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 2,
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            Stock Máximo
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                            {almacen.stock_maximo}
                        </Typography>
                    </Box>

                    {/* Progress Bar */}
                    <Box sx={{ mb: 1 }}>
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 0.5,
                            }}
                        >
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Capacidad
                            </Typography>
                            <Typography variant="caption" fontWeight="medium">
                                {stockPercentage.toFixed(1)}%
                            </Typography>
                        </Box>
                        <LinearProgress
                            variant="determinate"
                            value={stockPercentage}
                            color={stockColor}
                            sx={{
                                height: 8,
                                borderRadius: 4,
                                backgroundColor: "grey.200",
                            }}
                        />
                    </Box>
                </Box>

                {/* Action Button */}
                <Button
                    variant="outlined"
                    startIcon={<Info />}
                    fullWidth
                    sx={{
                        mt: "auto",
                        borderColor: "grey.300",
                        color: "text.primary",
                        "&:hover": {
                            borderColor: "primary.main",
                            backgroundColor: "primary.50",
                        },
                    }}
                >
                    Más Información
                </Button>
            </CardContent>
        </Card>
    );
}
