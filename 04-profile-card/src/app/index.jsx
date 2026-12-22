import { Image, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          style={styles.avtar}
        />

        <View style={styles.about}>
          <Text style={[styles.text, styles.name]}>Udit Namdev</Text>
          <Text style={[styles.text, styles.rollNo]}>Roll No. 512</Text>
          <Text style={[styles.text, styles.work]}>Full Stack Dev.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "black",
    flex: 1,
    padding: 20,
  },
  profileCard: {
    borderWidth: 2,
    borderColor: "gray",
    borderRadius: 12,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",

    justifyContent: "flex-start",
    gap: 20,
  },
  avtar: {
    height: 100,
    width: 100,
    borderRadius: 50,
    outlineWidth: 3,
    outlineColor: "#c0bee2",
    outlineStyle: "solid", // 'solid' | 'dotted' | 'dashed'
  },

  about: {},

  text: {
    color: "white",
  },

  name: {
    fontSize: 30,
  },
  rollNo: {
    fontSize: 20,
  },
  work: {
    fontSize: 16,
  },
});
