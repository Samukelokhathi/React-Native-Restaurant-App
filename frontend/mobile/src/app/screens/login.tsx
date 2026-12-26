import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import AuthLayout from "../../components/AuthLayout";
import FormInput from "../../components/FormInput";
import PrimaryButton from "../../components/PrimaryButton";
import TextLink from "../../components/TextLink";
import { loginUser, resendVerificationEmail } from "../../services/auth";
import { isEmailValid } from "../../utils/validation";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!isEmailValid(email) || !password) {
      return Alert.alert("Error", "Enter a valid email and your password");
    }

    setLoading(true);
    try {
      const user = await loginUser(email.trim(), password);
      if (!user.emailVerified) {
        Alert.alert("Verify your email", "You need a verified email before you can place orders.", [
          { text: "Later" },
          { text: "Resend email", onPress: resendVerificationEmail },
        ]);
      }
      router.replace("/");
    } catch (error: any) {
      Alert.alert("Login failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to order your favourites">
      <FormInput placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <FormInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <PrimaryButton title="Sign In" onPress={handleLogin} loading={loading} />
      <TextLink title="Forgot your password?" onPress={() => router.push("/screens/forgotPassword")} />
      <TextLink title="Create an account" onPress={() => router.push("/screens/register")} />
    </AuthLayout>
  );
}