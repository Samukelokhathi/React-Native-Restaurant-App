import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import AuthLayout from "../../components/AuthLayout";
import FormInput from "../../components/FormInput";
import PrimaryButton from "../../components/PrimaryButton";
import TextLink from "../../components/TextLink";
import { resetPassword } from "../../services/auth";
import { isEmailValid } from "../../utils/validation";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!isEmailValid(email)) return Alert.alert("Error", "Enter a valid email");

    setLoading(true);
    try {
      await resetPassword(email.trim());
      Alert.alert("Check your email", "Open the link we sent to choose a new password.");
      router.back();
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Reset password" subtitle="We will email you a link to reset it">
      <FormInput placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <PrimaryButton title="Send reset link" onPress={handleReset} loading={loading} />
      <TextLink title="Back to sign in" onPress={() => router.back()} />
    </AuthLayout>
  );
}