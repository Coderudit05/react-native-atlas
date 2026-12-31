import { Image, Pressable, Text, View } from "react-native";

import { useState } from "react";
import "../../global.css";

const CourseCard = () => {
  const [enrolled, setEnrolled] = useState(false);
  return (
    <View className="flex-1 bg-black justify-center p-4">
      <View className="overflow-hidden rounded-2xl bg-purple-50 p-4 ">
        <Image
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          className="w-full aspect-video bg-gray-700 rounded-2xl"
          resizeMode="contain"
        />

        <View className="bg-yellow-500 px-3 py-1 rounded-full absolute right-5 top-6">
          <Text className="text-lg">New</Text>
        </View>

        <View className="p-4">
          <Text className="text-lg font-bold text-gray-700">
            React Native with Expo
          </Text>
          <Text className="text-sm text-slate-500">
            Build Android & IOS Application with one Codebase
          </Text>
          <Pressable
            accessibilityRole="button"
            className={`px-4 py-2 rounded-lg mt-4 ${enrolled ? "bg-green-400" : "bg-indigo-400"}`}
            onPress={() => setEnrolled(!enrolled)}
          >
            <Text className="text-white text-2xl text-center">
              {enrolled ? "Enroll Now" : "Enrolled"}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default CourseCard;
