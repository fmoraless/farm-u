"use client";

import {
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Box,
    TextField,
    InputAdornment,
    Badge,
    Avatar,
    Menu,
    MenuItem,
    Divider,
} from "@mui/material";
import {
    Menu as MenuIcon,
    Search,
    Notifications,
    Settings,
    AccountCircle,
    Logout,
} from "@mui/icons-material";
import { useState } from "react";
import { useAuth, useLogout } from "@/hooks/useAuth";

const drawerWidth = 280;

interface TopBarProps {
    open: boolean;
    onToggleSidebar: () => void;
}

export default function TopBar({ open, onToggleSidebar }: TopBarProps) {
    const { user } = useAuth();
    const logout = useLogout();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [searchValue, setSearchValue] = useState("");

    const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleUserMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout.mutate();
        handleUserMenuClose();
    };

    const handleSearch = (event: React.FormEvent) => {
        event.preventDefault();
        console.log("Searching for:", searchValue);
        // Aquí implementarías la lógica de búsqueda
    };

    return (
        <AppBar
            position="fixed"
            sx={{
                width: { sm: open ? `calc(100% - ${drawerWidth}px)` : "100%" },
                ml: { sm: open ? `${drawerWidth}px` : 0 },
                backgroundColor: "white",
                color: "text.primary",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                borderBottom: "1px solid #e2e8f0",
                transition: (theme) =>
                    theme.transitions.create(["margin", "width"], {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.leavingScreen,
                    }),
            }}
        >
            <Toolbar>
                {/* Menu Button */}
                <IconButton
                    color="inherit"
                    aria-label="toggle drawer"
                    onClick={onToggleSidebar}
                    edge="start"
                    sx={{ mr: 2 }}
                >
                    <MenuIcon />
                </IconButton>

                {/* Page Title */}
                <Typography variant="h6" noWrap component="div" sx={{ mr: 4 }}>
                    Dashboard
                </Typography>

                {/* Search Bar */}
                <Box
                    component="form"
                    onSubmit={handleSearch}
                    sx={{ flexGrow: 1, maxWidth: 600, mr: 3 }}
                >
                    <TextField
                        fullWidth
                        placeholder="Buscar fármacos, categorías, etc..."
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        size="small"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search color="action" />
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                backgroundColor: "#f8fafc",
                                "&:hover": {
                                    backgroundColor: "#f1f5f9",
                                },
                                "&.Mui-focused": {
                                    backgroundColor: "white",
                                },
                            },
                        }}
                    />
                </Box>

                {/* Right Side Icons */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    {/* Notifications */}
                    <IconButton color="inherit">
                        <Badge badgeContent={3} color="error">
                            <Notifications />
                        </Badge>
                    </IconButton>

                    {/* Settings */}
                    <IconButton color="inherit">
                        <Settings />
                    </IconButton>

                    {/* User Menu */}
                    <IconButton
                        onClick={handleUserMenuOpen}
                        color="inherit"
                        sx={{ ml: 1 }}
                    >
                        <Avatar
                            sx={{
                                width: 32,
                                height: 32,
                                bgcolor: "primary.main",
                            }}
                        >
                            {user?.name?.charAt(0).toUpperCase()}
                        </Avatar>
                    </IconButton>

                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleUserMenuClose}
                        onClick={handleUserMenuClose}
                        PaperProps={{
                            elevation: 0,
                            sx: {
                                overflow: "visible",
                                filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                                mt: 1.5,
                                "& .MuiAvatar-root": {
                                    width: 32,
                                    height: 32,
                                    ml: -0.5,
                                    mr: 1,
                                },
                                "&::before": {
                                    content: '""',
                                    display: "block",
                                    position: "absolute",
                                    top: 0,
                                    right: 14,
                                    width: 10,
                                    height: 10,
                                    bgcolor: "background.paper",
                                    transform: "translateY(-50%) rotate(45deg)",
                                    zIndex: 0,
                                },
                            },
                        }}
                        transformOrigin={{
                            horizontal: "right",
                            vertical: "top",
                        }}
                        anchorOrigin={{
                            horizontal: "right",
                            vertical: "bottom",
                        }}
                    >
                        <MenuItem onClick={handleUserMenuClose}>
                            <Avatar sx={{ bgcolor: "primary.main" }}>
                                {user?.name?.charAt(0).toUpperCase()}
                            </Avatar>
                            <Box>
                                <Typography variant="subtitle2">
                                    {user?.name}
                                </Typography>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    {user?.email}
                                </Typography>
                            </Box>
                        </MenuItem>
                        <Divider />
                        <MenuItem onClick={handleUserMenuClose}>
                            <AccountCircle sx={{ mr: 2 }} />
                            Mi Perfil
                        </MenuItem>
                        <MenuItem onClick={handleUserMenuClose}>
                            <Settings sx={{ mr: 2 }} />
                            Configuración
                        </MenuItem>
                        <Divider />
                        <MenuItem
                            onClick={handleLogout}
                            disabled={logout.isPending}
                        >
                            <Logout sx={{ mr: 2 }} />
                            {logout.isPending
                                ? "Cerrando sesión..."
                                : "Cerrar Sesión"}
                        </MenuItem>
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
