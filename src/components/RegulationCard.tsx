import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Regulation } from "../utils/api";

interface RegulationCardProps {
  regulation: Regulation;
  onPress?: () => void;
}

export default function RegulationCard({ regulation, onPress }: RegulationCardProps) {
  return (
    <TouchableOpacity
      className="bg-white rounded-xl p-4 mb-3 shadow-sm"
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View className="flex-row items-center mb-2">
        <View className="bg-indigo-100 px-2 py-1 rounded mr-2">
          <Text className="text-xs font-medium text-indigo-700">{regulation.code}</Text>
        </View>
        <View className="bg-slate-100 px-2 py-1 rounded">
          <Text className="text-xs text-slate-600">{regulation.category}</Text>
        </View>
      </View>
      <Text className="text-base font-semibold text-slate-800" numberOfLines={2}>
        {regulation.title}
      </Text>
      <Text className="text-sm text-slate-500 mt-2" numberOfLines={2}>
        {regulation.content}
      </Text>
    </TouchableOpacity>
  );
}
