"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import authService, { LoginResponse } from '@/services/authService';

interface User {
    id: string;
    fullName: string;
    email: string;
    roleList: string[];
    tenant: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (data: LoginResponse, email: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    const logout = useCallback(() => {
        localStorage.clear();
        sessionStorage.clear();
        setUser(null);
        router.push('/');
    }, [router]);

    const login = useCallback((data: LoginResponse, email: string) => {
        localStorage.setItem('CLASHMATE_ACCESS_TOKEN', data.accessToken);
        localStorage.setItem('userId', data.userId);
        localStorage.setItem('tenant', data.tenant);
        localStorage.setItem('email', email);
        localStorage.setItem('CLASHMATE_ROLE_LIST', JSON.stringify(data.roleList));
        localStorage.setItem('CLASHMATE_PERMISSION_LIST', JSON.stringify(data.permissionList));
        localStorage.setItem('fullName', data.fullName);

        setUser({
            id: data.userId,
            fullName: data.fullName,
            email: email,
            roleList: data.roleList,
            tenant: data.tenant
        });
    }, []);

    useEffect(() => {
        const initAuth = () => {
            const token = localStorage.getItem('CLASHMATE_ACCESS_TOKEN');
            const fullName = localStorage.getItem('fullName');
            const email = localStorage.getItem('email');
            const userId = localStorage.getItem('userId');
            const roleListStr = localStorage.getItem('CLASHMATE_ROLE_LIST');
            const tenant = localStorage.getItem('tenant');

            if (token && userId && fullName && roleListStr && tenant) {
                setUser({
                    id: userId,
                    fullName: fullName,
                    email: email || "",
                    roleList: JSON.parse(roleListStr),
                    tenant: tenant
                });
            }
            setIsLoading(false);
        };

        if (typeof window !== 'undefined') {
            initAuth();
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
