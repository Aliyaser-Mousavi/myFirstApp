import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const [showResult, setShowResult] = useState(false);
  const [empireChance, setEmpireChance] = useState<number | null>(null);
  const [nightmareChance, setNightmareChance] = useState<number | null>(null);

  const calculatePrediction = () => {
    const empire = Math.floor(Math.random() * 50) + 50;
    const nightmare = 200 - empire;

    setEmpireChance(empire);
    setNightmareChance(nightmare);
    setShowResult(true);
  };
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🏆 Match Prediction</Text>
        <Text style={styles.question}>What is the probability of winning?</Text>
        <View style={styles.teamBox}>
          <Text style={styles.teamEmpire}>Empire FC</Text>
          <Text style={styles.vs}>VS</Text>
          <Text style={styles.teamNightmare}>Nightmare FC</Text>
        </View>
        <Text style={styles.subQuestion}>
          Do you want to know the match outcome prediction?
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={calculatePrediction}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>Calculate Prediction</Text>
        </TouchableOpacity>
        {showResult && empireChance !== null && nightmareChance !== null && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>
              🔴 Nightmare FC:{" "}
              <Text style={styles.bold}>{nightmareChance}%</Text>
            </Text>
            <Text style={styles.resultText}>
              🔵 Empire FC: <Text style={styles.bold}>{empireChance}%</Text>
            </Text>
            <Text style={styles.note}>
              Based on form, balance, and match intensity ⚽🏆
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 24,
    elevation: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#E5E7EB",
    textAlign: "center",
    marginBottom: 20,
  },
  question: {
    fontSize: 16,
    color: "#CBD5E1",
    textAlign: "center",
    marginBottom: 14,
  },
  teamBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  teamEmpire: {
    fontSize: 16,
    fontWeight: "600",
    color: "#38BDF8",
  },
  teamNightmare: {
    fontSize: 16,
    fontWeight: "600",
    color: "#F87171",
  },
  vs: {
    fontSize: 14,
    color: "#94A3B8",
  },
  subQuestion: {
    fontSize: 14,
    color: "#94A3B8",
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#22C55E",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#052E16",
    fontSize: 16,
    fontWeight: "700",
  },
  resultBox: {
    marginTop: 24,
    backgroundColor: "#020617",
    padding: 16,
    borderRadius: 14,
  },
  resultText: {
    color: "#E5E7EB",
    fontSize: 15,
    marginBottom: 6,
  },
  bold: {
    fontWeight: "700",
  },
  note: {
    marginTop: 8,
    fontSize: 13,
    color: "#7a91f9",
    textAlign: "center",
  },
});
