import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, TextInputProps } from "react-native";
import AuthLayout from "../../components/AuthLayout";
import FormInput from "../../components/FormInput";
import PrimaryButton from "../../components/PrimaryButton";
import TextLink from "../../components/TextLink";
import {
  RegistrationRecoveryError,
  registerUser,
} from "../../services/auth";
import { isEmailValid, isPhoneValid } from "../../utils/validation";

const emptyForm = {
  name: "",
  surname: "",
  email: "",
  password: "",
  contactNumber: "",
};

const fields: {
  key: keyof typeof emptyForm;
  placeholder: string;
  props?: TextInputProps;
}[] = [
  { key: "name", placeholder: "Name", props: { autoCapitalize: "words" } },
  {
    key: "surname",
    placeholder: "Surname",
    props: { autoCapitalize: "words" },
  },
  {
    key: "email",
    placeholder: "Email address",
    props: { keyboardType: "email-address" },
  },
  {
    key: "password",
    placeholder: "Password",
    props: { secureTextEntry: true },
  },
  {
    key: "contactNumber",
    placeholder: "Contact number",
    props: { keyboardType: "phone-pad" },
  },
];

export default function RegisterScreen() {
  const router = useRouter();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const update = (field: keyof typeof emptyForm) => (value: string) =>
    setForm((previous) => ({ ...previous, [field]: value }));

  const getFormError = () => {
    if (!form.name.trim() || !form.surname.trim())
      return "Fill in your name and surname";
    if (!isEmailValid(form.email)) return "Enter a valid email";
    if (form.password.length < 6)
      return "Password must be at least 6 characters";
    if (!isPhoneValid(form.contactNumber))
      return "Enter a valid contact number";
    return null;
  };

  const finishRegistration = () => {
    Alert.alert(
      "Account created",
      "We sent a verification link to your email. Verify it before placing orders.",
    );
    router.replace("/");
  };

  const retryProfileSetup = (recovery: RegistrationRecoveryError) => {
    setLoading(true);
    recovery
      .recover()
      .then(finishRegistration)
      .catch((error: any) => {
        Alert.alert("Profile setup failed", error.message, [
          {
            text: "Retry",
            onPress: () => retryProfileSetup(recovery),
          },
          { text: "Cancel", style: "cancel" },
        ]);
      })
      .finally(() => setLoading(false));
  };

  const handleRegister = async () => {
    const formError = getFormError();
    if (formError) return Alert.alert("Error", formError);

    setLoading(true);
    try {
      await registerUser({ ...form, email: form.email.trim() });
      finishRegistration();
    } catch (error: any) {
      if (error instanceof RegistrationRecoveryError) {
        Alert.alert("Registration needs recovery", error.message, [
          {
            text: "Retry profile setup",
            onPress: () => retryProfileSetup(error),
          },
          { text: "Cancel", style: "cancel" },
        ]);
      } else {
        Alert.alert("Registration failed", error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create account"
      subtitle="Register to place orders and track them"
    >
      {fields.map(({ key, placeholder, props }) => (
        <FormInput
          key={key}
          placeholder={placeholder}
          value={form[key]}
          onChangeText={update(key)}
          {...props}
        />
      ))}
      <PrimaryButton
        title="Create Account"
        onPress={handleRegister}
        loading={loading}
      />
      <TextLink
        title="Already have an account? Sign in"
        onPress={() => router.push("/screens/login")}
      />
    </AuthLayout>
  );
}
