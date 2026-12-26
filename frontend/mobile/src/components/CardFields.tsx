import { StyleSheet, View } from "react-native";
import { formatCardNumber, formatExpiry } from "../utils/card";
import FormInput from "./FormInput";

type Props = {
  cardNumber: string;
  expiry: string;
  onChangeCardNumber: (value: string) => void;
  onChangeExpiry: (value: string) => void;
};

export default function CardFields({ cardNumber, expiry, onChangeCardNumber, onChangeExpiry }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.cardNumber}>
        <FormInput
          placeholder="Card number"
          value={cardNumber}
          onChangeText={(value) => onChangeCardNumber(formatCardNumber(value))}
          keyboardType="number-pad"
        />
      </View>
      <View style={styles.expiry}>
        <FormInput
          placeholder="MM/YY"
          value={expiry}
          onChangeText={(value) => onChangeExpiry(formatExpiry(value))}
          keyboardType="number-pad"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 12 },
  // the card number needs more room, so it gets two thirds of the row
  cardNumber: { flex: 2 },
  expiry: { flex: 1 },
});