import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert, Image } from "react-native";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { submitTaskExecution } from "../utils/api";
import MindLinkChat from "../components/MindLinkChat";

type RouteType = RouteProp<RootStackParamList, "TaskExecution">;

export default function TaskExecutionScreen() {
  const route = useRoute<RouteType>();
  const navigation = useNavigation();
  const [photos, setPhotos] = useState<string[]>([]);
  const [result, setResult] = useState("");
  const [attachment, setAttachment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleTakePhoto = () => {
    const mockPhoto = "photo_" + Date.now();
    setPhotos([...photos, mockPhoto]);
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!result.trim()) {
      Alert.alert("提示", "请填写检查结果");
      return;
    }
    setSubmitting(true);
    try {
      await submitTaskExecution(route.params.taskId, { photos, result, attachment });
      setSubmitted(true);
    } catch (error) {
      Alert.alert("错误", "提交失败");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-4">
        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-base font-semibold text-slate-800 mb-4">任务详情</Text>
          <Text className="text-slate-600">{route.params.taskId}</Text>
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-base font-semibold text-slate-800 mb-3">📸 现场照片</Text>
          <View className="flex-row flex-wrap gap-2">
            {photos.map((photo, index) => (
              <View key={index} className="w-20 h-20 bg-slate-200 rounded-xl items-center justify-center relative">
                <Text className="text-xs text-slate-500">照片 {index + 1}</Text>
                <TouchableOpacity
                  className="absolute -top-2 -right-2 bg-red-500 w-6 h-6 rounded-full items-center justify-center"
                  onPress={() => handleRemovePhoto(index)}
                >
                  <Text className="text-white text-xs">✕</Text>
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity
              className="w-20 h-20 bg-slate-100 rounded-xl items-center justify-center border-2 border-dashed border-slate-300"
              onPress={handleTakePhoto}
            >
              <Text className="text-2xl text-slate-400">+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-base font-semibold text-slate-800 mb-3">📝 检查结果</Text>
          <TextInput
            className="bg-slate-50 rounded-xl p-3 text-slate-800 min-h-32"
            placeholder="请填写检查结果..."
            placeholderTextColor="#94a3b8"
            multiline
            value={result}
            onChangeText={setResult}
            textAlignVertical="top"
          />
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-base font-semibold text-slate-800 mb-3">📎 附件上传</Text>
          <TouchableOpacity className="bg-slate-100 rounded-xl p-4 items-center border-2 border-dashed border-slate-300">
            <Text className="text-slate-500">点击上传附件</Text>
          </TouchableOpacity>
        </View>

        {submitted ? (
          <MindLinkChat initialMessage="审核通过！您的执行记录已记录，系统将自动更新任务状态。" />
        ) : (
          <TouchableOpacity
            className={`bg-indigo-500 rounded-xl p-4 items-center ${submitting ? "opacity-50" : ""}`}
            onPress={handleSubmit}
            disabled={submitting}
          >
            <Text className="text-white font-semibold text-base">
              {submitting ? "提交中..." : "提交执行"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}
