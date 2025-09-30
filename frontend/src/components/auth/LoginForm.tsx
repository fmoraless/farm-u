"use client";

import { useState } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    InputAdornment,
    IconButton,
    Container,
    Alert,
} from "@mui/material";
import {
    Visibility,
    VisibilityOff,
    Email,
    Lock,
    LocalPharmacy,
} from "@mui/icons-material";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "@/lib/validations/auth";
import { useLogin } from "@/hooks/useAuth";

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);
    const login = useLogin();

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = (data: LoginFormData) => {
        login.mutate(data);
    };

    const handleTogglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <Container component="main" maxWidth="sm">
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    py: 4,
                }}
            >
                <Paper
                    elevation={8}
                    sx={{
                        padding: 4,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: "100%",
                        maxWidth: 400,
                        borderRadius: 2,
                    }}
                >
                    {/* Logo */}
                    <Box
                        sx={{
                            mb: 3,
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                        }}
                    >
                        <LocalPharmacy
                            sx={{
                                fontSize: 40,
                                color: "primary.main",
                            }}
                        />
                        <Typography
                            component="h1"
                            variant="h4"
                            color="primary"
                            fontWeight="bold"
                        >
                            Farm-U
                        </Typography>
                    </Box>

                    <Typography
                        component="h2"
                        variant="h5"
                        sx={{ mb: 3, textAlign: "center" }}
                    >
                        Iniciar Sesión
                    </Typography>

                    {login.isError && (
                        <Alert severity="error" sx={{ width: "100%", mb: 2 }}>
                            {login.error?.message || "Error al iniciar sesión"}
                        </Alert>
                    )}

                    <Box
                        component="form"
                        onSubmit={handleSubmit(onSubmit)}
                        sx={{ width: "100%" }}
                    >
                        <Controller
                            name="email"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    fullWidth
                                    label="Correo Electrónico"
                                    type="email"
                                    margin="normal"
                                    autoComplete="email"
                                    autoFocus
                                    error={!!errors.email}
                                    helperText={errors.email?.message}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Email color="action" />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            )}
                        />

                        <Controller
                            name="password"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    fullWidth
                                    label="Contraseña"
                                    type={showPassword ? "text" : "password"}
                                    margin="normal"
                                    autoComplete="current-password"
                                    error={!!errors.password}
                                    helperText={errors.password?.message}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Lock color="action" />
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label="toggle password visibility"
                                                    onClick={
                                                        handleTogglePasswordVisibility
                                                    }
                                                    edge="end"
                                                >
                                                    {showPassword ? (
                                                        <VisibilityOff />
                                                    ) : (
                                                        <Visibility />
                                                    )}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            )}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={login.isPending}
                            sx={{
                                mt: 3,
                                mb: 2,
                                py: 1.5,
                                fontSize: "1.1rem",
                            }}
                        >
                            {login.isPending
                                ? "Iniciando sesión..."
                                : "Iniciar Sesión"}
                        </Button>
                    </Box>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 2, textAlign: "center" }}
                    >
                        Sistema de Gestión Farmacéutica
                    </Typography>
                </Paper>
            </Box>
        </Container>
    );
}
