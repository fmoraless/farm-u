export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
    created_at: string;
    updated_at: string;
    rut?: string;
    apellido_p?: string;
    apellido_m?: string;
    type?: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        user: User;
        token: string;
        token_type: string;
    };
}

export interface UserResponse {
    success: boolean;
    data: User;
}

export interface ApiError {
    message: string;
    errors?: Record<string, string[]>;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
}
