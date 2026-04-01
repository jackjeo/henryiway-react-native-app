import React from "react";
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useQuery } from "@tanstack/react-query";
import { fetchComplianceStats, fetchPendingTasks, fetchWarnings, Task } from "../utils/api";
import TaskCard from "../components/TaskCard";
import { RootStackParamList } from "../navigation/AppNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [refreshing, setRefreshing] = React.useState(false);

  const { data: stats } = useQuery({
    queryKey: ["complianceStats"],
    queryFn: fetchComplianceStats,
  });

  const { data: tasks } = useQuery({
    queryKey: ["pendingTasks"],
    queryFn: fetchPendingTasks,
  });

  const { data: warnings } = useQuery({
    queryKey: ["warnings"],
    queryFn: fetchWarnings,
  });

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <ScrollView
      className="flex-1 bg-slate-50"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#6366f1"]} />
      }
    >
      <View className="p-4">
        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-base font-semibold text-slate-800 mb-4">本月合规完成率</Text>
          <View className="items-center">
            <View className="w-36 h-36 rounded-full border-8 border-indigo-500 items-center justify-center">
              <Text className="text-3xl font-bold text-indigo-600">{stats?.completionRate}%</Text>
            </View>
            <View className="flex-row justify-around w-full mt-4">
              <View className="items-center">
                <Text className="text-xl font-bold text-slate-800">{stats?.pendingTasks}</Text>
                <Text className="text-xs text-slate-500">待办任务</Text>
              </View>
              <View className="items-center">
                <Text className="text-xl font-bold text-amber-600">{stats?.warnings}</Text>
                <Text className="text-xs text-slate-500">预警提醒</Text>
              </View>
            </View>
          </View>
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-base font-semibold text-slate-800">本月待办任务</Text>
            <TouchableOpacity onPress={() => navigation.navigate("MainTabs", { screen: "Tasks" } as any)}>
              <Text className="text-sm text-indigo-500">查看全部</Text>
            </TouchableOpacity>
          </View>
          {tasks?.slice(0, 3).map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onPress={() => navigation.navigate("TaskDetail", { taskId: task.id })}
            />
          ))}
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-base font-semibold text-slate-800 mb-3">预警提醒</Text>
          {warnings?.map((warning) => (
            <View
              key={warning.id}
              className={`rounded-xl p-3 mb-2 ${
                warning.level === "urgent" ? "bg-red-50" : "bg-amber-50"
              }`}
            >
              <Text className={`text-sm ${warning.level === "urgent" ? "text-red-600" : "text-amber-600"}`}>
                ⚠️ {warning.message}
              </Text>
            </View>
          ))}
        </View>

        <View className="flex-row gap-3 mb-4">
          <TouchableOpacity className="flex-1 bg-indigo-500 rounded-xl p-4 items-center">
            <Text className="text-2xl mb-1">📋</Text>
            <Text className="text-sm font-medium text-white">开始问卷</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-green-500 rounded-xl p-4 items-center">
            <Text className="text-2xl mb-1">📊</Text>
            <Text className="text-sm font-medium text-white">生成报告</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
