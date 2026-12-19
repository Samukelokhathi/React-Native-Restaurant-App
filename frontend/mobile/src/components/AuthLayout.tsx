import { ReactNode } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { colors } from "../utils/theme";

type Props = { title: string; subtitle: string; children: ReactNode };

export default function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24, paddingTop: 60 },
  title: { fontSize: 30, fontWeight: "700", color: colors.text },
  subtitle: { color: colors.muted, marginTop: 6, marginBottom: 24 },
});