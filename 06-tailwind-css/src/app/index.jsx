import { View } from "react-native";
import "../../global.css";

const ComponentName = () => {
  return (
    <View className="bg-black flex-1 items-center justify-center gap-10 p-6">
      <View className="h-16 w-16 bg-blue-500 self-start"></View>
      <View className="h-16 w-16 bg-red-500 self-center"></View>
      <View className="h-16 w-16 bg-green-500 self-end"></View>
    </View>
  );
};

export default ComponentName;
