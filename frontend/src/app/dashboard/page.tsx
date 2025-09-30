'use client';

import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  AppBar,
  Toolbar,
  IconButton,
} from '@mui/material';
import { Logout, LocalPharmacy } from '@mui/icons-material';
import { useAuth, useLogout } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const logout = useLogout();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <Typography variant="h6">Cargando...</Typography>
      </Box>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  const handleLogout = () => {
    logout.mutate();
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <LocalPharmacy sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Farm-U Dashboard
          </Typography>
          <Typography variant="body1" sx={{ mr: 2 }}>
            Hola, {user?.name}
          </Typography>
          <IconButton
            size="large"
            edge="end"
            color="inherit"
            onClick={handleLogout}
            disabled={logout.isPending}
          >
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Paper
          sx={{
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <Typography variant="h4" component="h1" gutterBottom>
            Bienvenido al Sistema Farm-U
          </Typography>
          
          <Typography variant="h6" color="text.secondary" paragraph>
            Sistema de Gestión Farmacéutica
          </Typography>

          <Typography variant="body1" paragraph>
            ¡Hola {user?.name}! Has iniciado sesión exitosamente.
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Esta es una versión inicial del dashboard. Aquí se implementarán
            las funcionalidades principales del sistema de gestión farmacéutica.
          </Typography>

          <Box sx={{ mt: 3 }}>
            <Button
              variant="outlined"
              color="primary"
              onClick={handleLogout}
              disabled={logout.isPending}
            >
              {logout.isPending ? 'Cerrando sesión...' : 'Cerrar Sesión'}
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}