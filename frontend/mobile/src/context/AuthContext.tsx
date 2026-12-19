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
  card: { last4: string; expiry: string };
};    

type AuthContextType = {
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  isAdmin: false,
  loading: true,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setProfile(null);
        setIsAdmin(false);
        setLoading(false);
      }
    });
  }, []);

  useEffect(() => {
    if (!user) return;

    const stopProfile = onSnapshot(doc(db, "users", user.uid), (snap) =>
      setProfile((snap.data() as UserProfile) ?? null),
    );
    const stopAdmin = onSnapshot(doc(db, "admins", user.uid), (snap) => {
      setIsAdmin(snap.exists());
      setLoading(false);
    });

    return () => {
      stopProfile();
      stopAdmin();
    };
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, profile, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
