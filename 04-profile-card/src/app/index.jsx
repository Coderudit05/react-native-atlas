import { StyleSheet, Text, View } from "react-native";

const ComponentName = () => {
  return (
    <View style={styles.container}>
      <Text>ComponentName</Text>
    </View>
  );
};

export default ComponentName;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
