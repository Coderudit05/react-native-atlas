// // import { Image, StyleSheet, Text } from "react-native";
// // import { SafeAreaView } from "react-native-safe-area-context";

// // export default function index() {
// //   return (
// //     <SafeAreaView
// //       style={{
// //         padding: 10,
// //         flex: 1,
// //         backgroundColor: "black",
// //         justifyContent: "center",
// //         alignItems: "center",
// //       }}
// //     >
// //       <Text style={{ color: "white", fontSize: 50 }}>index</Text>
// //       <Image
// //         source={require("../../assets/images/icon.png")}
// //         style={{ height: 150, width: 150 }}
// //       />

// //       <Image
// //         source={{
// //           uri: "https://images.unsplash.com/photo-1797033247356-b88a056bf16b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
// //         }}
// //         style={{ height: 150, width: 150 }}
// //       />
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({});

// // /*

// // A. Local image — require()
// // B. Remote image — { uri: "..." }
// // */

// // Applying the CSS in React Native
// // There are three ways to use CSS in React Native

// // 1) Inline CSS
// // 2) Using JavaScript Object
// // 3) Using the StyleSheet provided by React-Native

// import { StyleSheet, Text, View } from "react-native";

// // const card = {
// //   backgroundColor: "black",
// //   padding: 20,
// //   borderRadius: 20,
// // };

// // const text = {
// //   color: "white",
// //   fontSize: 20,
// //   margin: 10,
// // };

// // const text1 = {
// //   color: "yellow",
// // };
// // const text2 = {
// //   color: "orange",
// // };
// // const text3 = {
// //   color: "green",
// // };
// export default function F() {
//   return (
//     <View
//       style={{
//         padding: 10,
//         flex: 1,
//         alignItems: "center",
//         justifyContent: "center",
//       }}
//     >
//       <View style={styles.card}>
//         <Text style={[styles.text, styles.text1]}>My Name is Udit Namdev</Text>
//         <Text style={[styles.text, styles.text2]}>My age is 23 Years Old</Text>
//         <Text style={[styles.text, styles.text3]}>I am from Bhopal</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: "black",
//     padding: 20,
//     borderRadius: 20,
//   },
//   text: { color: "white", fontSize: 20, margin: 10 },
//   text1: { color: "orange" },
//   text2: { color: "yellow" },
//   text3: { color: "green" },
// });

import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

export default function CourseCard() {
  const [enrolled, setEnrolled] = useState(false);

  return (
    <View className="flex-1 justify-center bg-slate-100 p-4">
      <View className="overflow-hidden rounded-2xl bg-white shadow-md">
        {/* w-full + aspect-video = full width, always in a 16:9 shape */}
        <Image
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          className="aspect-video w-full bg-slate-900"
          resizeMode="contain"
        />

        {/* absolute lifts the badge out of the layout, so it pushes nothing down */}
        <View className="absolute right-3 top-3 rounded-full bg-yellow-400 px-3 py-1">
          <Text className="text-xs font-extrabold text-yellow-900">NEW</Text>
        </View>

        <View className="gap-2 p-4">
          <Text className="text-xl font-bold text-slate-900">
            React Native with Expo
          </Text>
          <Text className="text-sm text-slate-500" numberOfLines={2}>
            12 lessons · Build Android and iOS apps from one JavaScript codebase
          </Text>

          {/* The ternary picks one full class name: green when enrolled, blue when not */}
          <Pressable
            accessibilityRole="button"
            onPress={() => setEnrolled(!enrolled)}
            className={`mt-2 items-center rounded-xl py-3 active:opacity-80 ${
              enrolled ? "bg-green-600" : "bg-blue-600"
            }`}
          >
            <Text className="text-base font-bold text-white">
              {enrolled ? "Enrolled ✓" : "Enroll now"}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
