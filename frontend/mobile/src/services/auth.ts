import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase";
import { toSavedCard } from "../utils/card";

const authErrorMessage = (error: any, fallback: string) => {
  switch (error.code) {
    case "auth/email-already-in-use":
      return "Email already in use";
    case "auth/weak-password":
      return "Password should be at least 6 characters";
    case "auth/invalid-credential":
      return "Incorrect email or password";
    default:
      return fallback;
  }
};

// 👤 REGISTER USER
export const registerUser = async (data: {
  name: string;
  surname: string;
  email: string;
  password: string;
  contactNumber: string;
  address: string;
  cardNumber: string;
  cardExpiry: string;
}) => {
  try {
    const { user } = await createUserWithEmailAndPassword(auth, data.email, data.password);

    await setDoc(doc(db, "users", user.uid), {
      name: data.name,
      surname: data.surname,
      email: data.email,
      contactNumber: data.contactNumber,
      address: data.address,
      card: toSavedCard(data.cardNumber, data.cardExpiry),
      createdAt: serverTimestamp(),
    });

    await sendEmailVerification(user);
    return user;
  } catch (error: any) {
    throw new Error(authErrorMessage(error, "User registration failed"));
  }
};

// 🔐 LOGIN
export const loginUser = async (email: string, password: string) => {
  try {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    return user;
  } catch (error: any) {
    throw new Error(authErrorMessage(error, "Login failed"));
  }
};

// 🚪 LOGOUT, VERIFICATION & PASSWORD RESET
export const logoutUser = () => signOut(auth);

export const resendVerificationEmail = async () => {
  if (auth.currentUser) await sendEmailVerification(auth.currentUser);
};

export const resetPassword = async (email: string) => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error: any) {
    throw new Error(authErrorMessage(error, "Could not send reset email"));
  }
};