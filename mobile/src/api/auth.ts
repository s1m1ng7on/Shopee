import { saveToken } from '@/storage/auth-storage';
import { api } from './client';

export interface SignupDto {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

export interface LoginDto {
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    accountId: string;
    firstName: string;
    lastName: string;
    email: string;
}

export async function signup(data: SignupDto) {
    const response = await api.post<AuthResponse>('/api/auth/signup', data);
    await saveToken(response.data.token);

    return response.data;
}

export async function login(data: LoginDto) {
    const response = await api.post<AuthResponse>('/api/auth/login', data);
    await saveToken(response.data.token);
    return response.data;
}
