import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import apiClient from "@/lib/api";
import { LoginFormData, RegisterFormData } from "@/lib/validations/auth";

interface AuthError {
    message: string;
    errors?: Record<string, string[]>;
}

export const AUTH_KEYS = {
    user: ["auth", "user"] as const,
};

// Login mutation
export function useLogin() {
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: LoginFormData) => apiClient.login(data),
        onSuccess: (response) => {
            queryClient.setQueryData(AUTH_KEYS.user, response.data.user);
            toast.success(response.message || "Inicio de sesión exitoso");
            router.push("/dashboard");
        },
        onError: (error: AuthError) => {
            toast.error(error.message || "Error al iniciar sesión");
        },
    });
}

// Register mutation
export function useRegister() {
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: RegisterFormData) => apiClient.register(data),
        onSuccess: (response) => {
            queryClient.setQueryData(AUTH_KEYS.user, response.data.user);
            toast.success(response.message || "Registro exitoso");
            router.push("/dashboard");
        },
        onError: (error: AuthError) => {
            toast.error(error.message || "Error al registrarse");
        },
    });
}

// Logout mutation
export function useLogout() {
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => apiClient.logout(),
        onSuccess: () => {
            queryClient.clear();
            toast.success("Sesión cerrada exitosamente");
            router.push("/login");
        },
        onError: (error: AuthError) => {
            toast.error(error.message || "Error al cerrar sesión");
        },
    });
}

// Get current user query
export function useCurrentUser() {
    return useQuery({
        queryKey: AUTH_KEYS.user,
        queryFn: () => apiClient.getCurrentUser(),
        enabled: apiClient.isAuthenticated(),
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}

// Check if user is authenticated
export function useAuth() {
    const { data: user, isLoading, error } = useCurrentUser();

    return {
        user,
        isLoading,
        isAuthenticated: !!user && !error,
        error,
    };
}
