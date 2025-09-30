"use client";

import { useMemo } from "react";
import {
    MaterialReactTable,
    useMaterialReactTable,
    type MRT_ColumnDef,
} from "material-react-table";
import {
    Box,
    Chip,
    IconButton,
    Tooltip,
    Paper,
    Typography,
} from "@mui/material";
import { Visibility, Edit, Warning } from "@mui/icons-material";
import { FarmacoResumen } from "@/types/dashboard";

interface FarmacosTableProps {
    data: FarmacoResumen[];
    isLoading?: boolean;
}

export default function FarmacosTable({
    data,
    isLoading = false,
}: FarmacosTableProps) {
    const columns = useMemo<MRT_ColumnDef<FarmacoResumen>[]>(
        () => [
            {
                accessorKey: "codigo",
                header: "Código",
                size: 100,
                Cell: ({ cell }) => (
                    <Typography variant="body2" fontFamily="monospace">
                        {cell.getValue<string>()}
                    </Typography>
                ),
            },
            {
                accessorKey: "nombre",
                header: "Fármaco",
                size: 200,
                Cell: ({ cell }) => (
                    <Typography variant="body2" fontWeight="medium">
                        {cell.getValue<string>()}
                    </Typography>
                ),
            },
            {
                accessorKey: "categoria",
                header: "Categoría",
                size: 150,
                Cell: ({ cell }) => (
                    <Chip
                        label={cell.getValue<string>()}
                        size="small"
                        variant="outlined"
                        color="primary"
                    />
                ),
            },
            {
                accessorKey: "area",
                header: "Área",
                size: 150,
                Cell: ({ cell }) => (
                    <Chip
                        label={cell.getValue<string>()}
                        size="small"
                        variant="filled"
                        color="secondary"
                    />
                ),
            },
            {
                accessorKey: "stock_actual",
                header: "Stock Actual",
                size: 120,
                Cell: ({ cell, row }) => {
                    const actual = cell.getValue<number>();
                    const minimo = row.original.stock_minimo;
                    const isLow = actual <= minimo;

                    return (
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                            }}
                        >
                            <Typography
                                variant="body2"
                                fontWeight="medium"
                                color={isLow ? "error.main" : "text.primary"}
                            >
                                {actual}
                            </Typography>
                            {isLow && (
                                <Tooltip title="Stock bajo">
                                    <Warning color="error" fontSize="small" />
                                </Tooltip>
                            )}
                        </Box>
                    );
                },
            },
            {
                accessorKey: "stock_minimo",
                header: "Stock Mínimo",
                size: 120,
                Cell: ({ cell }) => (
                    <Typography variant="body2">
                        {cell.getValue<number>()}
                    </Typography>
                ),
            },
            {
                accessorKey: "stock_maximo",
                header: "Stock Máximo",
                size: 120,
                Cell: ({ cell }) => (
                    <Typography variant="body2">
                        {cell.getValue<number>()}
                    </Typography>
                ),
            },
            {
                accessorKey: "cantidad_reponer",
                header: "A Reponer",
                size: 120,
                Cell: ({ cell }) => {
                    const cantidad = cell.getValue<number>();
                    return (
                        <Chip
                            label={cantidad}
                            size="small"
                            color={cantidad > 0 ? "warning" : "success"}
                            variant={cantidad > 0 ? "filled" : "outlined"}
                        />
                    );
                },
            },
            {
                accessorKey: "precio_unitario",
                header: "Precio Unit.",
                size: 120,
                Cell: ({ cell }) => {
                    const precio = cell.getValue<number>();
                    return precio ? (
                        <Typography variant="body2">
                            ${precio.toFixed(2)}
                        </Typography>
                    ) : (
                        <Typography variant="body2" color="text.secondary">
                            -
                        </Typography>
                    );
                },
            },
        ],
        []
    );

    const table = useMaterialReactTable({
        columns,
        data,
        enableRowSelection: false,
        enableColumnOrdering: true,
        enableGlobalFilter: true,
        enableColumnFilters: true,
        enablePagination: true,
        enableSorting: true,
        enableBottomToolbar: true,
        enableTopToolbar: true,
        muiTableBodyRowProps: () => ({
            sx: {
                "&:hover": {
                    backgroundColor: "action.hover",
                },
            },
        }),
        muiTablePaperProps: {
            elevation: 0,
            sx: {
                border: "1px solid #e2e8f0",
                borderRadius: 2,
            },
        },
        muiTopToolbarProps: {
            sx: {
                backgroundColor: "background.paper",
                borderBottom: "1px solid #e2e8f0",
            },
        },
        muiBottomToolbarProps: {
            sx: {
                backgroundColor: "background.paper",
                borderTop: "1px solid #e2e8f0",
            },
        },
        muiTableContainerProps: {
            sx: {
                maxHeight: "600px",
            },
        },
        initialState: {
            pagination: {
                pageSize: 10,
                pageIndex: 0,
            },
            sorting: [
                {
                    id: "nombre",
                    desc: false,
                },
            ],
        },
        state: {
            isLoading,
        },
        renderRowActions: ({ row }) => (
            <Box sx={{ display: "flex", gap: "8px" }}>
                <Tooltip title="Ver detalles">
                    <IconButton
                        color="primary"
                        onClick={() => console.log("Ver:", row.original)}
                    >
                        <Visibility />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Editar">
                    <IconButton
                        color="secondary"
                        onClick={() => console.log("Editar:", row.original)}
                    >
                        <Edit />
                    </IconButton>
                </Tooltip>
            </Box>
        ),
        enableRowActions: true,
        positionActionsColumn: "last",
    });

    return (
        <Paper sx={{ width: "100%" }}>
            <Box sx={{ p: 2, borderBottom: "1px solid #e2e8f0" }}>
                <Typography variant="h6" fontWeight="bold">
                    Resumen de Fármacos
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Gestión de inventario y control de stock
                </Typography>
            </Box>
            <MaterialReactTable table={table} />
        </Paper>
    );
}
