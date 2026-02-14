import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function LearningScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.learn}>Learning Page</Text>
        <Text style={styles.write}>Write everything you learn here.</Text>
      </View>
      <View>
        <Text style={styles.help}>I am here to help you</Text>
        <Text style={styles.fake}>This is fake button, be careful!</Text>
        <Button title="Do not click me!!!" />
      </View>
      <View style={styles.Favorites}>
        <Button
          title="Go to Goals page"
          onPress={() => router.push("/goals")}
        />
      </View>
      <View style={styles.Favorites}>
        <Button
          title="Go to Favorites"
          onPress={() => router.push("/favorites")}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  learn: { fontSize: 22, fontWeight: "bold" },
  write: { marginTop: 10 },
  help: { fontSize: 16, color: "#3B82F6", paddingTop: 20 },
  fake: {
    marginBottom: 20,
    marginTop: 20,
    fontSize: 16,
    color: "red",
    borderWidth: 2,
    borderColor: "red",
    padding: 10,
  },
  Favorites: { marginTop: "auto", paddingBottom: 20 },
});
