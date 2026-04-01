import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useQuery } from "@tanstack/react-query";
import { fetchPosts, Post } from "../utils/api";
import PostCard from "../components/PostCard";
import { RootStackParamList } from "../navigation/AppNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const CATEGORIES = ["全部", "安全", "环保", "劳动", "综合"];

export default function DiscussionsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [activeCategory, setActiveCategory] = useState("全部");

  const { data: posts } = useQuery({
    queryKey: ["posts", activeCategory],
    queryFn: () => fetchPosts(activeCategory),
  });

  return (
    <View className="flex-1 bg-slate-50">
      <View className="bg-white p-4">
        <FlatList
          horizontal
          data={CATEGORIES}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              className={`px-4 py-2 rounded-full mr-2 ${
                activeCategory === item ? "bg-indigo-500" : "bg-slate-100"
              }`}
              onPress={() => setActiveCategory(item)}
            >
              <Text
                className={`text-sm font-medium ${
                  activeCategory === item ? "text-white" : "text-slate-600"
                }`}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onPress={() => navigation.navigate("PostDetail", { postId: item.id })}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <View className="items-center py-8">
            <Text className="text-slate-400">暂无帖子</Text>
          </View>
        }
      />
      <TouchableOpacity
        className="absolute bottom-6 right-6 w-14 h-14 bg-indigo-500 rounded-full items-center justify-center shadow-lg"
        onPress={() => navigation.navigate("CreatePost", { category: activeCategory })}
      >
        <Text className="text-2xl text-white">+</Text>
      </TouchableOpacity>
    </View>
  );
}
