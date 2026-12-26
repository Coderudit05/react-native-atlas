import { Text, View } from "react-native";

import "../../global.css";

const ComponentName = () => {
  return (
    <View className="flex-1 bg-black items-center justify-center">
      <View className="h-36 w-96 border border-white px-2 py-4 items-center justify-center rounded-3xl">
        <Text className="text-indigo-400 text-3xl">ComponentName</Text>
      </View>
    </View>
  );
};

export default ComponentName;
