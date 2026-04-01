import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteType = RouteProp<RootStackParamList, "TaskDetail">;

export default function TaskDetailScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();

  const task = {
    id: route.params.taskId,
    title: "安全生产检查",
    type: "安全检查",
    dueDate: "2024-01-15",
    assignee: "张三",
    status: "pending",
    description: "对生产车间进行全面安全检查，包括设备状态、消防设施、电气线路等。",
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-4">
        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <View className="flex-row items-center mb-3">
            <View className="bg-indigo-100 px-3 py-1 rounded-full mr-2">
              <Text className="text-sm text-indigo-700 font-medium">{task.type}</Text>
            </View>
            <View className="bg-amber-100 px-3 py-1 rounded-full">
              <Text className="text-sm text-amber-700 font-medium">待办</Text>
            </View>
          </View>
          <Text className="text-xl font-bold text-slate-800 mb-4">{task.title}</Text>
          <View className="border-t border-slate-100 pt-4">
            <View className="flex-row mb-2">
              <Text className="text-slate-500 w-20">责任人</Text>
              <Text className="text-slate-800">{task.assignee}</Text>
            </View>
            <View className="flex-row mb-2">
              <Text className="text-slate-500 w-20">到期时间</Text>
              <Text className="text-slate-800">{task.dueDate}</Text>
            </View>
            <View className="flex-row">
              <Text className="text-slate-500 w-20">任务描述</Text>
              <Text className="text-slate-800 flex-1">{task.description}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          className="bg-indigo-500 rounded-xl p-4 items-center"
          onPress={() => navigation.navigate("TaskExecution", { taskId: task.id })}
        >
          <Text className="text-white font-semibold text-base">执行任务</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
