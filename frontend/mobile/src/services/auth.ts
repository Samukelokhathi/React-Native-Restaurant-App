import {
  createUserWithEmailAndPassword,
  deleteUser,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase";

const authErrorMessage = (error: any, fallback: string) => {
  switch (error.code) {
    case "auth/network-request-failed":
    case "unavailable":
      return "Failed to connect to the server. Check your internet connection and try again.";
    case "auth/email-already-in-use":
      return "Email already in use";
    case "auth/weak-password":
      return "Password should be at least 6 characters";
    case "auth/invalid-credential":
      return "Incorrect email or password";
    case "auth/invalid-api-key":
      return "Firebase API key is invalid. Check your .env file.";
    case "auth/operation-not-allowed":
      return "Email/Password sign-in is not enabled in Firebase.";
    case "permission-denied":
      return "Database permission denied. Check your Firestore rules.";
    default:
      return `${fallback} (${error.code ?? error.message})`;
  }
};

// 👤 REGISTER USER
export const registerUser = async (data: {
  name: string;
  surname: string;
  email: string;
  password: string;
  contactNumber: string;
}) => {
  try {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password,
    );

    try {
      await setDoc(doc(db, "users", user.uid), {
        name: data.name,
        surname: data.surname,
        email: data.email,
        contactNumber: data.contactNumber,
        address: "",
        card: null,
        createdAt: serverTimestamp(),
      });
    } catch (profileError) {
      // do not leave an account without a profile behind
      await deleteUser(user);
      throw profileError;
    }

    // not fatal: the user is offered a resend on login
    sendEmailVerification(user).catch(() => {});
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
