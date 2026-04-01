import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchUserProfile } from "../utils/api";

export default function ProfileScreen() {
  const { data: user } = useQuery({
    queryKey: ["userProfile"],
    queryFn: fetchUserProfile,
  });

  const MenuItem = ({ icon, title, subtitle, onPress }: any) => (
    <TouchableOpacity
      className="bg-white rounded-xl p-4 mb-3 flex-row items-center shadow-sm"
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text className="text-2xl mr-3">{icon}</Text>
      <View className="flex-1">
        <Text className="text-base font-medium text-slate-800">{title}</Text>
        {subtitle && <Text className="text-sm text-slate-500">{subtitle}</Text>}
      </View>
      <Text className="text-slate-400">›</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-4">
        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm items-center">
          <View className="w-20 h-20 bg-indigo-100 rounded-full items-center justify-center mb-3">
            <Text className="text-3xl">👤</Text>
          </View>
          <Text className="text-xl font-bold text-slate-800">{user?.name}</Text>
          <Text className="text-sm text-slate-500 mt-1">{user?.department}</Text>
          <Text className="text-sm text-slate-400">{user?.position}</Text>
        </View>

        <View className="flex-row mb-4 gap-3">
          <TouchableOpacity className="flex-1 bg-white rounded-xl p-4 items-center shadow-sm">
            <Text className="text-2xl font-bold text-indigo-600">{user?.initiatedTasks}</Text>
            <Text className="text-sm text-slate-500 mt-1">发起的任务</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-white rounded-xl p-4 items-center shadow-sm">
            <Text className="text-2xl font-bold text-amber-600">{user?.pendingTasks}</Text>
            <Text className="text-sm text-slate-500 mt-1">待执行任务</Text>
          </TouchableOpacity>
        </View>

        <MenuItem
          icon="📋"
          title="我的任务"
          subtitle="查看发起的任务和待执行的任务"
        />
        <MenuItem
          icon="📊"
          title="我的报告"
          subtitle="查看已生成的合规报告"
        />
        <MenuItem
          icon="⚙️"
          title="设置"
          subtitle="通知设置、账号管理等"
        />
        <MenuItem
          icon="❓"
          title="帮助与反馈"
          subtitle="常见问题、联系客服"
        />
      </View>
    </ScrollView>
  );
}
