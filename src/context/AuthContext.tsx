"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import axios from "axios";

type User = { id: number; username: string; email: string } | null;

interface AuthContextType {
    user: User;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // چک توکن از localStorage (ساده برای تست)
        const token = localStorage.getItem("token");
        if (token) {
            // می‌تونی اینجا validate کنی با /auth/me اما dummyjson نداره، پس ساده فرض می‌کنیم
            setUser({ id: 1, username: "kminchelle", email: "kminchelle@qq.com" }); // نمونه
        }
        setLoading(false);
    }, []);

    const login = async (username: string, password: string) => {
        try {
            const res = await axios.post("https://dummyjson.com/auth/login", {
                username,
                password,
            });
            const { token, ...userData } = res.data;
            localStorage.setItem("token", token);
            setUser(userData);
        } catch (err) {
            console.error("Login failed", err);
            throw err;
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};