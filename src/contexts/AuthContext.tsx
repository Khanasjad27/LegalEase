import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";

export interface UserProfile {
  id: string;
  email: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
  };
}

export interface Session {
  user: UserProfile;
  access_token: string;
  expires_at: number;
}

interface AuthContextType {
  user: UserProfile | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  demoLogin: () => void;
}

const AUTH_STORAGE_KEY = "legalease_auth_session";
const REGISTERED_USERS_KEY = "legalease_registered_users";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Check saved local session
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const parsedSession: Session = JSON.parse(stored);
        if (parsedSession && parsedSession.user) {
          setSession(parsedSession);
          setUser(parsedSession.user);
        }
      }
    } catch (e) {
      console.warn("Failed to read auth session from storage", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const signUp = async (email: string, password: string, fullName?: string): Promise<{ error: Error | null }> => {
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const usersStr = localStorage.getItem(REGISTERED_USERS_KEY);
      const registeredUsers: Record<string, { password: string; name?: string }> = usersStr ? JSON.parse(usersStr) : {};

      if (registeredUsers[normalizedEmail]) {
        const err = new Error("This email is already registered. Please sign in instead.");
        toast({
          title: "Account exists",
          description: err.message,
          variant: "destructive",
        });
        return { error: err };
      }

      registeredUsers[normalizedEmail] = {
        password,
        name: fullName || normalizedEmail.split("@")[0],
      };
      localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registeredUsers));

      const newUser: UserProfile = {
        id: "usr_" + Date.now(),
        email: normalizedEmail,
        user_metadata: {
          full_name: fullName || normalizedEmail.split("@")[0],
        },
      };

      const newSession: Session = {
        user: newUser,
        access_token: "local_token_" + Math.random().toString(36).substring(2),
        expires_at: Date.now() + 7 * 24 * 3600 * 1000,
      };

      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newSession));
      setUser(newUser);
      setSession(newSession);

      toast({
        title: "Account created successfully",
        description: `Welcome to LegalEase, ${newUser.user_metadata?.full_name}!`,
      });

      return { error: null };
    } catch (err: any) {
      toast({
        title: "Sign up error",
        description: err.message || "Failed to create account.",
        variant: "destructive",
      });
      return { error: err };
    }
  };

  const signIn = async (email: string, password: string): Promise<{ error: Error | null }> => {
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const usersStr = localStorage.getItem(REGISTERED_USERS_KEY);
      const registeredUsers: Record<string, { password: string; name?: string }> = usersStr ? JSON.parse(usersStr) : {};

      // Allow demo user or registered user
      if (normalizedEmail === "demo@legalease.in" || registeredUsers[normalizedEmail]?.password === password) {
        const userName = registeredUsers[normalizedEmail]?.name || "Demo User";
        const loggedUser: UserProfile = {
          id: "usr_" + (normalizedEmail === "demo@legalease.in" ? "demo_123" : Date.now()),
          email: normalizedEmail,
          user_metadata: {
            full_name: userName,
          },
        };

        const newSession: Session = {
          user: loggedUser,
          access_token: "local_token_" + Math.random().toString(36).substring(2),
          expires_at: Date.now() + 7 * 24 * 3600 * 1000,
        };

        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newSession));
        setUser(loggedUser);
        setSession(newSession);

        toast({
          title: "Welcome back!",
          description: `Signed in as ${loggedUser.email}`,
        });

        return { error: null };
      }

      // If user is not yet created, for developer/portfolio friendliness, auto-register if valid credentials
      if (!registeredUsers[normalizedEmail] && password.length >= 6) {
        return signUp(normalizedEmail, password);
      }

      const err = new Error("Invalid email or password.");
      toast({
        title: "Sign in failed",
        description: err.message,
        variant: "destructive",
      });
      return { error: err };
    } catch (err: any) {
      return { error: err };
    }
  };

  const demoLogin = () => {
    const demoUser: UserProfile = {
      id: "usr_demo_123",
      email: "demo@legalease.in",
      user_metadata: {
        full_name: "Advocate Rahul Sharma",
      },
    };
    const newSession: Session = {
      user: demoUser,
      access_token: "demo_token",
      expires_at: Date.now() + 7 * 24 * 3600 * 1000,
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newSession));
    setUser(demoUser);
    setSession(newSession);
    toast({
      title: "Demo Mode Active",
      description: "Signed in as Advocate Rahul Sharma",
    });
  };

  const signOut = async () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
    setSession(null);
    toast({
      title: "Signed out",
      description: "You have been signed out successfully.",
    });
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signUp, signIn, signOut, demoLogin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
