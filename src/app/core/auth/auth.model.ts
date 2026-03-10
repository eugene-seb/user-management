export type UserRole = 'admin' | 'viewer';

export interface AuthUser {
    id: string;
    email: string;
    role: UserRole;
    token: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    user: AuthUser;
    token: string;
}