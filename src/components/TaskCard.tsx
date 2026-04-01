import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Task } from "../utils/api";

interface TaskCardProps {
  task: Task;
  onPress?: () => void;
}

export default function TaskCard({ task, onPress }: TaskCardProps) {
  const statusColors: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    in_progress: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
  };

  const statusLabels: Record<string, string> = {
    pending: "待办",
    in_progress: "进行中",
    completed: "已完成",
  };

  return (
    <TouchableOpacity
      className="bg-white rounded-xl p-4 mb-3 shadow-sm"
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View className="flex-row justify-between items-start mb-2">
        <Text className="text-base font-semibold text-slate-800 flex-1" numberOfLines={2}>
          {task.title}
        </Text>
        <View className={`px-2 py-1 rounded-full ${statusColors[task.status]}`}>
          <Text className="text-xs font-medium">{statusLabels[task.status]}</Text>
        </View>
      </View>
      <View className="flex-row items-center mt-2">
        <View className="bg-slate-100 px-2 py-1 rounded mr-2">
          <Text className="text-xs text-slate-600">{task.type}</Text>
        </View>
        <Text className="text-xs text-slate-500">📅 {task.dueDate}</Text>
      </View>
      <View className="flex-row items-center mt-2">
        <Text className="text-xs text-slate-400">责任人：{task.assignee}</Text>
      </View>
    </TouchableOpacity>
  );
}
