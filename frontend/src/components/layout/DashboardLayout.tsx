"use client";

import { useState, ReactNode } from "react";
import { Box, Toolbar } from "@mui/material";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

const drawerWidth = 280;

interface DashboardLayoutProps {
    children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const handleToggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <Box sx={{ display: "flex" }}>
            {/* TopBar */}
            <TopBar open={sidebarOpen} onToggleSidebar={handleToggleSidebar} />

            {/* Sidebar */}
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: {
                        sm: sidebarOpen
                            ? `calc(100% - ${drawerWidth}px)`
                            : "100%",
                    },
                    ml: { sm: sidebarOpen ? `${drawerWidth}px` : 0 },
                    transition: (theme) =>
                        theme.transitions.create(["margin", "width"], {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        }),
                    backgroundColor: "#f8fafc",
                    minHeight: "100vh",
                }}
            >
                <Toolbar /> {/* Spacer for TopBar */}
                <Box sx={{ p: 3 }}>{children}</Box>
            </Box>
        </Box>
    );
}
