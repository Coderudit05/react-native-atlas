// import { Image, StyleSheet, Text } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// export default function index() {
//   return (
//     <SafeAreaView
//       style={{
//         padding: 10,
//         flex: 1,
//         backgroundColor: "black",
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <Text style={{ color: "white", fontSize: 50 }}>index</Text>
//       <Image
//         source={require("../../assets/images/icon.png")}
//         style={{ height: 150, width: 150 }}
//       />

//       <Image
//         source={{
//           uri: "https://images.unsplash.com/photo-1797033247356-b88a056bf16b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
//         }}
//         style={{ height: 150, width: 150 }}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({});

// /*

// A. Local image — require()
// B. Remote image — { uri: "..." }
// */

// Applying the CSS in React Native
// There are three ways to use CSS in React Native

// 1) Inline CSS
// 2) Using JavaScript Object
// 3) Using the StyleSheet provided by React-Native

import { StyleSheet, Text, View } from "react-native";

// const card = {
//   backgroundColor: "black",
//   padding: 20,
//   borderRadius: 20,
// };

// const text = {
//   color: "white",
//   fontSize: 20,
//   margin: 10,
// };

// const text1 = {
//   color: "yellow",
// };
// const text2 = {
//   color: "orange",
// };
// const text3 = {
//   color: "green",
// };
export default function F() {
  return (
    <View
      style={{
        padding: 10,
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View style={styles.card}>
        <Text style={[styles.text, styles.text1]}>My Name is Udit Namdev</Text>
        <Text style={[styles.text, styles.text2]}>My age is 23 Years Old</Text>
        <Text style={[styles.text, styles.text3]}>I am from Bhopal</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "black",
    padding: 20,
    borderRadius: 20,
  },
  text: { color: "white", fontSize: 20, margin: 10 },
  text1: { color: "orange" },
  text2: { color: "yellow" },
  text3: { color: "green" },
});
