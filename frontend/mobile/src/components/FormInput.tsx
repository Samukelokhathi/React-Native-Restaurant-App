import { StyleSheet, TextInput, TextInputProps } from "react-native";
import { colors } from "../utils/theme";

export default function FormInput(props: TextInputProps) {
  return (
    <TextInput
      style={styles.input}
      placeholderTextColor={colors.muted}
      autoCapitalize="none"
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.card,
    color: colors.text,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
  },
});