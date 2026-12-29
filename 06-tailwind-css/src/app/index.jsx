import { View } from "react-native";
import "../../global.css";

const ComponentName = () => {
  return (
    <View className="bg-black flex-1 items-center justify-center gap-10 p-6 ">
      <View className="flex-row flex-wrap items-center justify-center gap-6">
        <View className="h-20 w-20 bg-white rounded-xl p-2 items-center justify-center">
          <View className="h-4 w-4 bg-black rounded-full"></View>
        </View>
        <View className="h-20 w-20 bg-white rounded-xl p-2 items-center justify-between">
          <View className="h-4 w-4 bg-black rounded-full self-start"></View>
          <View className="h-4 w-4 bg-black rounded-full self-end"></View>
        </View>
        <View className="h-20 w-20 bg-white rounded-xl p-2 items-center justify-between">
          <View className="h-4 w-4 bg-black rounded-full self-start"></View>
          <View className="h-4 w-4 bg-black rounded-full self-center"></View>
          <View className="h-4 w-4 bg-black rounded-full self-end"></View>
        </View>
        <View className="h-20 w-20 bg-white rounded-xl p-2 items-center justify-between">
          <View className="w-full flex-row justify-between">
            <View className="h-4 w-4 bg-black rounded-full "></View>
            <View className="h-4 w-4 bg-black rounded-full "></View>
          </View>
          <View className="w-full flex-row justify-between">
            <View className="h-4 w-4 bg-black rounded-full "></View>
            <View className="h-4 w-4 bg-black rounded-full "></View>
          </View>
        </View>
        <View className="h-20 w-20 bg-white rounded-xl p-2 items-center justify-between">
          <View className="w-full flex-row justify-between">
            <View className="h-4 w-4 bg-black rounded-full "></View>
            <View className="h-4 w-4 bg-black rounded-full "></View>
          </View>
          <View className="h-4 w-4 bg-black rounded-full self-center"></View>
          <View className="w-full flex-row justify-between">
            <View className="h-4 w-4 bg-black rounded-full "></View>
            <View className="h-4 w-4 bg-black rounded-full "></View>
          </View>
        </View>
        <View className="h-20 w-20 bg-white rounded-xl p-2 items-center justify-between">
          <View className="w-full flex-row justify-between">
            <View className="h-4 w-4 bg-black rounded-full "></View>
            <View className="h-4 w-4 bg-black rounded-full "></View>
          </View>
          <View className="flex-row w-full justify-between">
            <View className="h-4 w-4 bg-black rounded-full self-center"></View>
            <View className="h-4 w-4 bg-black rounded-full self-center"></View>
          </View>
          <View className="w-full flex-row justify-between">
            <View className="h-4 w-4 bg-black rounded-full "></View>
            <View className="h-4 w-4 bg-black rounded-full "></View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ComponentName;
