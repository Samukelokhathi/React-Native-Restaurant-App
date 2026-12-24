import {
  User,
  createUserWithEmailAndPassword,
  deleteUser,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase";

export class RegistrationRecoveryError extends Error {
  constructor(
    profileError: any,
    cleanupError: any,
    public readonly recover: () => Promise<User>,
  ) {
    super(
      `Profile creation failed: ${authErrorMessage(profileError, "Profile creation failed")}. ` +
        `The account could not be removed (${cleanupError.code ?? cleanupError.message}). ` +
        "Retry profile setup to finish registration.",
    );
    this.name = "RegistrationRecoveryError";
  }
}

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

const writeUserProfile = (
  user: User,
  data: {
    name: string;
    surname: string;
    email: string;
    contactNumber: string;
  },
) =>
  setDoc(doc(db, "users", user.uid), {
    name: data.name,
    surname: data.surname,
    email: data.email,
    contactNumber: data.contactNumber,
    address: "",
    card: null,
    createdAt: serverTimestamp(),
  });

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
      await writeUserProfile(user, data);
    } catch (profileError) {
      try {
        await deleteUser(user);
      } catch (cleanupError: any) {
        const recover = async () => {
          await writeUserProfile(user, data);
          sendEmailVerification(user).catch(() => {});
          return user;
        };
        throw new RegistrationRecoveryError(
          profileError,
          cleanupError,
          recover,
        );
      }
      throw profileError;
    }

    // not fatal: the user is offered a resend on login
    sendEmailVerification(user).catch(() => {});
    return user;
  } catch (error: any) {
    if (error instanceof RegistrationRecoveryError) throw error;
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
