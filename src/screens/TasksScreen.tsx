import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, RefreshControl } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useQuery } from "@tanstack/react-query";
import { fetchTasks, Task } from "../utils/api";
import TaskCard from "../components/TaskCard";
import { RootStackParamList } from "../navigation/AppNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const TABS = ["全部", "待办", "进行中", "已完成"];

export default function TasksScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [activeTab, setActiveTab] = useState("全部");
  const [refreshing, setRefreshing] = useState(false);

  const { data: tasks, isLoading } = useQuery({
    queryKey: ["tasks", activeTab],
    queryFn: () => fetchTasks(activeTab),
  });

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const renderTab = ({ item }: { item: string }) => (
    <TouchableOpacity
      className={`px-4 py-2 rounded-full mr-2 ${
        activeTab === item ? "bg-indigo-500" : "bg-slate-100"
      }`}
      onPress={() => setActiveTab(item)}
    >
      <Text
        className={`text-sm font-medium ${
          activeTab === item ? "text-white" : "text-slate-600"
        }`}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-slate-50">
      <View className="bg-white p-4">
        <FlatList
          horizontal
          data={TABS}
          renderItem={renderTab}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 16 }}
        />
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={() => navigation.navigate("TaskDetail", { taskId: item.id })}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#6366f1"]} />
        }
        ListEmptyComponent={
          <View className="items-center py-8">
            <Text className="text-slate-400">暂无任务</Text>
          </View>
        }
      />
    </View>
  );
}
