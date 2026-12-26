// import { Text, View } from "react-native";

// import "../../global.css";

// const ComponentName = () => {
//   return (
//     <View className="flex-1 bg-black items-center justify-center">
//       <View className="h-36 w-96 border border-white px-2 py-4 items-center justify-center rounded-3xl">
//         <Text className="text-indigo-400 text-3xl">ComponentName</Text>
//       </View>
//     </View>
//   );
// };

// export default ComponentName;

// --------------------------------------------------------------------------------

// Name Badge
/*
import { Text, View } from "react-native";

import "../../global.css";

const ComponentName = () => {
  return (
    <View className="flex-1 items-center justify-center">
      <View className="h-36 w-96 bg-[#EBF5FE] border border-[#3E84FE] px-2 py-4 items-center justify-center rounded-2xl">
        <Text className="text-black text-3xl font-bold">Udit Namdev</Text>
        <Text className="text-[#3A4D72] text-2xl">Full Stack Developer</Text>
        <Text className="text-indigo-400 text-xl">Batch 2030</Text>
      </View>
    </View>
  );
};

export default ComponentName;
*/

// --------------------------------------------------------------------------------

//

// Name Badge
/*

import { Text, View } from "react-native";

import "../../global.css";

const EventTicket = () => {
  return (
    <View className="flex-1 items-center justify-center bg-[#F0F7FA]">
      <View className="flex-row gap-10 px-4 py-6 rounded-xl bg-white border border-gray-200">
        <View className="bg-[#D8EAFE] p-4 rounded-xl">
          <Text className="text-3xl font-medium text-[#1639BE]">Dec</Text>
          <Text className="text-4xl font-extrabold">12</Text>
        </View>
        <View>
          <Text className="text-3xl font-medium mb-2">Campus Tech Meet</Text>
          <Text className="text-xl">10 AM - Computer Lab</Text>
        </View>
      </View>
    </View>
  );
};

export default EventTicket;


*/

// --------------------------------------------------------------------------------

// Student Id Card
/*

import { Image, Text, View } from "react-native";

import "../../global.css";

const StudentIdCard = () => {
  return (
    <View className="flex-1 items-center justify-center bg-[#F0F7FA]">
      <View className="bg-white rounded-xl overflow-hidden">
        <View className="bg-[#403DC5] p-2">
          <Text className="text-white">Student Id Card</Text>
        </View>
        <View className="flex-row gap-6 p-4">
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            className="h-20 w-20 rounded-full border-2 border-blue-400"
          />
          <View>
            <Text className="text-3xl font-bold">Rahul Sharma</Text>
            <Text className="text-xl font-medium text-gray-700">
              Full Stack Developer
            </Text>
            <Text className="text-xl font-medium text-gray-700">
              Roll no. 50 - Batch 2026
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default StudentIdCard;
*/

import { Pressable, Text, View } from "react-native";

import { useState } from "react";
import "../../global.css";

const LikeBtn = () => {
  const [likes, setLikes] = useState(0);
  return (
    <View className="flex-1 items-center justify-center bg-[#F0F7FA]">
      <View className="bg-white  w-72 rounded-2xl p-6 items-center justify-center">
        <Text className="text-7xl">{likes}</Text>
        <Pressable
          accessibilityRole="button"
          className="bg-[#27d027] px-6 py-4 rounded-lg"
          onPress={() => setLikes(likes + 1)}
          onLongPress={() => setLikes(0)}
        >
          <Text className="text-3xl text-white">
            {likes > 1 ? "Likes" : "Like"}
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          className="bg-[#d02768] px-6 py-4 rounded-lg my-2"
          onPress={() => setLikes(0)}
        >
          <Text className="text-3xl text-white">Rest</Text>
        </Pressable>
        <Text>Long Press to Reset</Text>
      </View>
    </View>
  );
};

export default LikeBtn;
