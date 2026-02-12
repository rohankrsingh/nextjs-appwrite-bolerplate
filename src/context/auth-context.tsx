'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import authService from '@/lib/appwrite';
import { Models } from 'appwrite';
import { useRouter } from 'next/navigation';

interface AuthContextType {
    user: Models.User<Models.Preferences> | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    loginGoogle: () => Promise<void>;
    loginGithub: () => Promise<void>;
    signup: (email: string, password: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
    logoutAllSessions: () => Promise<void>;
    updateName: (name: string) => Promise<void>;
    updateEmail: (email: string, password: string) => Promise<void>;
    updatePassword: (password: string, oldPassword: string) => Promise<void>;
    getUserPreferences: () => Promise<Models.Preferences>;
    updateUserPreferences: (prefs: Record<string, any>) => Promise<void>;
    sendVerificationEmail: (url: string) => Promise<void>;
    sendPasswordRecovery: (email: string, url: string) => Promise<void>;
    listSessions: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        checkAuth();
    }, []);

    async function checkAuth() {
        try {
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    async function login(email: string, password: string) {
        try {
            await authService.login({ email, password });
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
            router.push('/dashboard');
        } catch (error: any) {
            throw new Error(error.message || 'Login failed');
        }
    }

    async function loginGoogle() {
        try {
            await authService.loginGoogle();
        } catch (error: any) {
            throw new Error(error.message || 'Google login failed');
        }
    }

    async function loginGithub() {
        try {
            await authService.loginGithub();
        } catch (error: any) {
            throw new Error(error.message || 'GitHub login failed');
        }
    }

    async function signup(email: string, password: string, name: string) {
        try {
            await authService.createAccount({ email, password, name });
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
            router.push('/dashboard');
        } catch (error: any) {
            throw new Error(error.message || 'Signup failed');
        }
    }

    async function logout() {
        try {
            await authService.logoutCurrentSession();
            setUser(null);
            router.push('/login');
        } catch (error: any) {
            throw new Error(error.message || 'Logout failed');
        }
    }

    async function logoutAllSessions() {
        try {
            await authService.logout();
            setUser(null);
            router.push('/login');
        } catch (error: any) {
            throw new Error(error.message || 'Logout failed');
        }
    }

    async function updateName(name: string) {
        try {
            await authService.updateAccountName(name);
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
        } catch (error: any) {
            throw new Error(error.message || 'Failed to update name');
        }
    }

    async function updateEmail(email: string, password: string) {
        try {
            await authService.updateAccountEmail(email, password);
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
        } catch (error: any) {
            throw new Error(error.message || 'Failed to update email');
        }
    }

    async function updatePassword(password: string, oldPassword: string) {
        try {
            await authService.updateAccountPassword(password, oldPassword);
        } catch (error: any) {
            throw new Error(error.message || 'Failed to update password');
        }
    }

    async function getUserPreferences() {
        try {
            return await authService.getUserPref();
        } catch (error: any) {
            throw new Error(error.message || 'Failed to get preferences');
        }
    }

    async function updateUserPreferences(prefs: Record<string, any>) {
        try {
            await authService.updateUserPref(prefs);
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
        } catch (error: any) {
            throw new Error(error.message || 'Failed to update preferences');
        }
    }

    async function sendVerificationEmail(url: string) {
        try {
            await authService.sendVerificationEmail(url);
        } catch (error: any) {
            throw new Error(error.message || 'Failed to send verification email');
        }
    }

    async function sendPasswordRecovery(email: string, url: string) {
        try {
            await authService.sendPasswordRecovery(email, url);
        } catch (error: any) {
            throw new Error(error.message || 'Failed to send password recovery email');
        }
    }

    async function listSessions() {
        try {
            return await authService.listSessions();
        } catch (error: any) {
            throw new Error(error.message || 'Failed to list sessions');
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                loginGoogle,
                loginGithub,
                signup,
                logout,
                logoutAllSessions,
                updateName,
                updateEmail,
                updatePassword,
                getUserPreferences,
                updateUserPreferences,
                sendVerificationEmail,
                sendPasswordRecovery,
                listSessions,
            }}
        >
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
