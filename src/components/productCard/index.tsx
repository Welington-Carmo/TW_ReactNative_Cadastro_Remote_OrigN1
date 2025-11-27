import { theme } from "@/src/theme";
import { StyleSheet, Text, View } from "react-native";

interface ProductCardProps {
  nome: string
}
const ProductCard = ({nome}: ProductCardProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{nome}</Text>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.gray[300],
    padding: 10,
    borderRadius: 4,
  },
  text: {
    color: "#1F1F1F",
    fontSize: 16,
    fontWeight: "medium",
  },
});

export default ProductCard;