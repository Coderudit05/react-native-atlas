import { StyleSheet, Text, View } from "react-native";

export default function index() {
  return (
    <View style={[styles.container]}>
      <View style={[styles.card]}>
        <Text style={[styles.text, styles.name]}>Udit Namdev</Text>
        <Text style={[styles.text, styles.work]}>Full Stack Developer</Text>
        <Text style={[styles.text, styles.batch]}>Batch 2027</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    borderWidth: 2,
    borderColor: "#007BFF",
    borderRadius: 12,
    padding: 10,
  },
  text: {
    color: "white",
  },

  name: {
    fontSize: 40,
    fontWeight: 900,
  },

  work: {
    fontSize: 30,
    fontWeight: 500,
  },
  batch: {
    fontSize: 20,
    fontWeight: 300,
  },
});
