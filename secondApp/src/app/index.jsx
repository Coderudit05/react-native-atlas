import { Image, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function index() {
  return (
    <SafeAreaView
      style={{
        padding: 10,
        flex: 1,
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ color: "white", fontSize: 50 }}>index</Text>
      <Image
        source={require("../../assets/images/icon.png")}
        style={{ height: 150, width: 150 }}
      />

      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1797033247356-b88a056bf16b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        }}
        style={{ height: 150, width: 150 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});

/*

A. Local image — require()
B. Remote image — { uri: "..." }
*/
