import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/auth";
import { colors } from "../utils/theme";

export default function LandingScreen() {
  const router = useRouter();
  const { user, error, retry } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Ember & Oak</Text>
      <Text style={styles.tagline}>Wood-fired kitchen & bar</Text>

      {error && (
        <>
          <Text style={styles.error}>{error}</Text>
          <PrimaryButton title="Retry" onPress={retry} outline />
        </>
      )}

      {user ? (
        <>
          <Text style={styles.signedIn}>Signed in as {user.email}</Text>
          <PrimaryButton title="Sign Out" onPress={logoutUser} outline />
        </>
      ) : (
        <>
          <PrimaryButton title="Sign In" onPress={() => router.push("/screens/login")} />
          <PrimaryButton title="Create Account" onPress={() => router.push("/screens/register")} outline />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: colors.background },
  brand: { fontSize: 38, fontWeight: "700", color: colors.text },
  tagline: { color: colors.muted, marginBottom: 32 },
  signedIn: { color: colors.text, marginBottom: 8 },
  error: { color: colors.accent, marginBottom: 12 },
});