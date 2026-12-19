import { Text, View, StyleSheet } from "react-native";
import "../config/firebase";
export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/auth";
import { colors } from "../utils/theme";

export default function LandingScreen() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Ember & Oak</Text>
      <Text style={styles.tagline}>Wood-fired kitchen & bar</Text>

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
});