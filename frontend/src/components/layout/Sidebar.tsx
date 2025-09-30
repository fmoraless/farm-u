"use client";

import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Collapse,
    Box,
    Typography,
    Divider,
} from "@mui/material";
import {
    Home,
    Inventory,
    Assessment,
    LocalPharmacy,
    Category,
    TrendingUp,
    Warning,
    ExpandLess,
    ExpandMore,
    Settings,
} from "@mui/icons-material";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const drawerWidth = 280;

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [inventoryOpen, setInventoryOpen] = useState(true);

    const handleInventoryClick = () => {
        setInventoryOpen(!inventoryOpen);
    };

    const handleNavigation = (path: string) => {
        router.push(path);
    };

    const isActive = (path: string) => pathname === path;

    const menuItems = [
        {
            text: "Home",
            icon: <Home />,
            path: "/dashboard",
        },
        {
            text: "Inventario",
            icon: <Inventory />,
            hasSubmenu: true,
            subItems: [
                {
                    text: "Fármacos",
                    icon: <LocalPharmacy />,
                    path: "/dashboard/farmacos",
                },
                {
                    text: "Categorías",
                    icon: <Category />,
                    path: "/dashboard/categorias",
                },
                {
                    text: "Movimientos",
                    icon: <TrendingUp />,
                    path: "/dashboard/movimientos",
                },
                {
                    text: "Alertas de Stock",
                    icon: <Warning />,
                    path: "/dashboard/alertas",
                },
            ],
        },
        {
            text: "Reportes",
            icon: <Assessment />,
            path: "/dashboard/reportes",
        },
        {
            text: "Configuración",
            icon: <Settings />,
            path: "/dashboard/configuracion",
        },
    ];

    return (
        <Drawer
            variant="persistent"
            anchor="left"
            open={open}
            sx={{
                width: open ? drawerWidth : 0,
                flexShrink: 0,
                transition: (theme) =>
                    theme.transitions.create("width", {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.leavingScreen,
                    }),
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                    backgroundColor: "#f8fafc",
                    borderRight: "1px solid #e2e8f0",
                    transition: (theme) =>
                        theme.transitions.create("transform", {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        }),
                },
            }}
        >
            <Box sx={{ overflow: "auto" }}>
                {/* Logo */}
                <Box
                    sx={{
                        p: 3,
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        backgroundColor: "primary.main",
                        color: "white",
                    }}
                >
                    <LocalPharmacy sx={{ fontSize: 32 }} />
                    <Typography variant="h5" fontWeight="bold">
                        Farm-U
                    </Typography>
                </Box>

                <Divider />

                {/* Menu Items */}
                <List sx={{ px: 2, py: 1 }}>
                    {menuItems.map((item) => (
                        <Box key={item.text}>
                            <ListItem disablePadding sx={{ mb: 0.5 }}>
                                <ListItemButton
                                    onClick={
                                        item.hasSubmenu
                                            ? handleInventoryClick
                                            : () => handleNavigation(item.path!)
                                    }
                                    sx={{
                                        borderRadius: 2,
                                        backgroundColor: isActive(
                                            item.path || ""
                                        )
                                            ? "primary.main"
                                            : "transparent",
                                        color: isActive(item.path || "")
                                            ? "white"
                                            : "text.primary",
                                        "&:hover": {
                                            backgroundColor: isActive(
                                                item.path || ""
                                            )
                                                ? "primary.dark"
                                                : "action.hover",
                                        },
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            color: isActive(item.path || "")
                                                ? "white"
                                                : "text.secondary",
                                            minWidth: 40,
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={item.text}
                                        primaryTypographyProps={{
                                            fontWeight: isActive(
                                                item.path || ""
                                            )
                                                ? 600
                                                : 400,
                                        }}
                                    />
                                    {item.hasSubmenu &&
                                        (inventoryOpen ? (
                                            <ExpandLess />
                                        ) : (
                                            <ExpandMore />
                                        ))}
                                </ListItemButton>
                            </ListItem>

                            {/* Submenu */}
                            {item.hasSubmenu && (
                                <Collapse
                                    in={inventoryOpen}
                                    timeout="auto"
                                    unmountOnExit
                                >
                                    <List component="div" disablePadding>
                                        {item.subItems?.map((subItem) => (
                                            <ListItem
                                                key={subItem.text}
                                                disablePadding
                                                sx={{ mb: 0.5 }}
                                            >
                                                <ListItemButton
                                                    onClick={() =>
                                                        handleNavigation(
                                                            subItem.path
                                                        )
                                                    }
                                                    sx={{
                                                        pl: 4,
                                                        borderRadius: 2,
                                                        backgroundColor:
                                                            isActive(
                                                                subItem.path
                                                            )
                                                                ? "primary.main"
                                                                : "transparent",
                                                        color: isActive(
                                                            subItem.path
                                                        )
                                                            ? "white"
                                                            : "text.primary",
                                                        "&:hover": {
                                                            backgroundColor:
                                                                isActive(
                                                                    subItem.path
                                                                )
                                                                    ? "primary.dark"
                                                                    : "action.hover",
                                                        },
                                                    }}
                                                >
                                                    <ListItemIcon
                                                        sx={{
                                                            color: isActive(
                                                                subItem.path
                                                            )
                                                                ? "white"
                                                                : "text.secondary",
                                                            minWidth: 36,
                                                        }}
                                                    >
                                                        {subItem.icon}
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        primary={subItem.text}
                                                        primaryTypographyProps={{
                                                            fontSize:
                                                                "0.875rem",
                                                            fontWeight:
                                                                isActive(
                                                                    subItem.path
                                                                )
                                                                    ? 600
                                                                    : 400,
                                                        }}
                                                    />
                                                </ListItemButton>
                                            </ListItem>
                                        ))}
                                    </List>
                                </Collapse>
                            )}
                        </Box>
                    ))}
                </List>
            </Box>
        </Drawer>
    );
}
