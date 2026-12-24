import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../config/firebase";

export type UserProfile = {
  name: string;
  surname: string;
  email: string;
  contactNumber: string;
  address: string;
  card: { last4: string; expiry: string } | null;
};

type AuthContextType = {
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  loading: boolean;
  error: string | null;
  retry: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  isAdmin: false,
  loading: true,
  error: null,
  retry: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [adminError, setAdminError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setProfile(null);
        setIsAdmin(false);
        setProfileError(null);
        setAdminError(null);
        setLoading(false);
      }
    });
  }, []);

  useEffect(() => {
    if (!user) return;

    setLoading(true);
    setProfile(null);
    setIsAdmin(false);
    setProfileError(null);
    setAdminError(null);

    const stopProfile = onSnapshot(
      doc(db, "users", user.uid),
      (snap) => setProfile((snap.data() as UserProfile) ?? null),
      (snapshotError) => {
        setProfile(null);
        setProfileError(
          `Unable to load your profile (${snapshotError.message}).`,
        );
        setLoading(false);
      },
    );
    const stopAdmin = onSnapshot(
      doc(db, "admins", user.uid),
      (snap) => {
        setIsAdmin(snap.exists());
        setLoading(false);
        setAdminError(null);
      },
      (snapshotError) => {
        setIsAdmin(false);
        setAdminError(
          `Unable to load your account role (${snapshotError.message}).`,
        );
        setLoading(false);
      },
    );

    return () => {
      stopProfile();
      stopAdmin();
    };
  }, [user, retryKey]);

  const retry = () => {
    setLoading(true);
    setProfileError(null);
    setAdminError(null);
    setRetryKey((key) => key + 1);
  };
  const error = [profileError, adminError].filter(Boolean).join(" ") || null;

  return (
    <AuthContext.Provider
      value={{ user, profile, isAdmin, loading, error, retry }}
    >
      {children}
    </AuthContext.Provider>
  );
};
