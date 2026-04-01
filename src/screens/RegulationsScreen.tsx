import React, { useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useQuery } from "@tanstack/react-query";
import { fetchRegulations, Regulation } from "../utils/api";
import RegulationCard from "../components/RegulationCard";
import { RootStackParamList } from "../navigation/AppNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const CATEGORIES = ["全部", "安全", "环保", "劳动", "综合"];

export default function RegulationsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [activeCategory, setActiveCategory] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: regulations } = useQuery({
    queryKey: ["regulations", activeCategory],
    queryFn: () => fetchRegulations(activeCategory),
  });

  const filteredRegulations = regulations?.filter((reg) =>
    reg.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View className="flex-1 bg-slate-50">
      <View className="bg-white p-4">
        <View className="bg-slate-100 rounded-xl px-3 py-2 mb-3 flex-row items-center">
          <Text className="text-slate-400 mr-2">🔍</Text>
          <TextInput
            className="flex-1 text-slate-800 text-sm"
            placeholder="搜索法规..."
            placeholderTextColor="#94a3b8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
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
        data={filteredRegulations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RegulationCard
            regulation={item}
            onPress={() => navigation.navigate("RegulationDetail", { regulationId: item.id })}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <View className="items-center py-8">
            <Text className="text-slate-400">暂无法规</Text>
          </View>
        }
      />
    </View>
  );
}
