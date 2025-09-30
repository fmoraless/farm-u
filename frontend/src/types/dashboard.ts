export interface Almacen {
    id: number;
    nombre: string;
    tipo: "botiquin" | "carro_urgencias" | "maletin_urgencias";
    total_farmacos: number;
    stock_maximo: number;
    stock_fisico: number;
    ubicacion?: string;
}

export interface FarmacoResumen {
    id: number;
    nombre: string;
    codigo: string;
    categoria: string;
    stock_actual: number;
    stock_minimo: number;
    stock_maximo: number;
    area: string;
    cantidad_reponer: number;
    precio_unitario?: number;
    fecha_vencimiento?: string;
}

export interface DashboardStats {
    total_farmacos: number;
    total_almacenes: number;
    alertas_stock: number;
    movimientos_hoy: number;
    valor_inventario: number;
}
