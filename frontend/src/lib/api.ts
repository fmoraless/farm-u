import { LoginFormData, RegisterFormData } from "@/lib/validations/auth";
import { LoginResponse, User, ApiError } from "@/types/auth";

const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

class ApiClient {
    private baseURL: string;

    constructor(baseURL: string) {
        this.baseURL = baseURL;
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<T> {
        const token = this.getToken();

        const config: RequestInit = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                ...(token && { Authorization: `Bearer ${token}` }),
                ...options.headers,
            },
            ...options,
        };

        const response = await fetch(`${this.baseURL}${endpoint}`, config);

        if (!response.ok) {
            const errorData: ApiError = await response.json().catch(() => ({
                message: "Error de conexión",
            }));
            throw {
                status: response.status,
                message: errorData.message,
                errors: errorData.errors,
            };
        }

        return response.json();
    }

    private getToken(): string | null {
        if (typeof window !== "undefined") {
            return localStorage.getItem("auth_token");
        }
        return null;
    }

    private setToken(token: string): void {
        if (typeof window !== "undefined") {
            localStorage.setItem("auth_token", token);
        }
    }

    private removeToken(): void {
        if (typeof window !== "undefined") {
            localStorage.removeItem("auth_token");
        }
    }

    // Auth methods
    async login(data: LoginFormData): Promise<LoginResponse> {
        const response = await this.request<LoginResponse>("/auth/login", {
            method: "POST",
            body: JSON.stringify(data),
        });

        this.setToken(response.data.token);
        return response;
    }

    async register(data: RegisterFormData): Promise<LoginResponse> {
        const response = await this.request<LoginResponse>("/auth/register", {
            method: "POST",
            body: JSON.stringify(data),
        });

        this.setToken(response.data.token);
        return response;
    }

    async logout(): Promise<void> {
        try {
            await this.request("/auth/logout", {
                method: "POST",
            });
        } finally {
            this.removeToken();
        }
    }

    async getCurrentUser(): Promise<User> {
        const response = await this.request<{ success: boolean; data: User }>(
            "/auth/me"
        );
        return response.data;
    }

    async refreshToken(): Promise<LoginResponse> {
        const response = await this.request<LoginResponse>("/auth/refresh", {
            method: "POST",
        });
        this.setToken(response.data.token);
        return response;
    }

    // Check if user is authenticated
    isAuthenticated(): boolean {
        return !!this.getToken();
    }
}

export const apiClient = new ApiClient(API_BASE_URL);
export default apiClient;
