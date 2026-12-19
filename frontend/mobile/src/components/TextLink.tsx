import { Text, TouchableOpacity } from "react-native";
import { colors } from "../utils/theme";

export default function TextLink({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ alignItems: "center", padding: 10 }}>
      <Text style={{ color: colors.accent, fontWeight: "600" }}>{title}</Text>
    </TouchableOpacity>
  );
}
