import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from "react-native";
import { colors } from "../utils/theme";

type Props = { title: string; onPress: () => void; outline?: boolean; loading?: boolean };

export default function PrimaryButton({ title, onPress, outline, loading }: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, outline && styles.outline]}
      onPress={onPress}
      disabled={loading}
    >
      {loading ? <ActivityIndicator color={colors.text} /> : <Text style={styles.text}>{title}</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: colors.accent, borderRadius: 10, padding: 15, alignItems: "center", marginTop: 10 },
  outline: { backgroundColor: "transparent", borderWidth: 1, borderColor: colors.accent },
  text: { color: colors.text, fontSize: 16, fontWeight: "600" },
});