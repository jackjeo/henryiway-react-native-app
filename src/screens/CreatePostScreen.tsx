import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";

type RouteType = RouteProp<RootStackParamList, "CreatePost">;

const CATEGORIES = ["安全", "环保", "劳动", "综合"];

export default function CreatePostScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteType>();
  const [category, setCategory] = useState(route.params?.category || "安全");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert("提示", "请输入标题");
      return;
    }
    if (!content.trim()) {
      Alert.alert("提示", "请输入内容");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      navigation.goBack();
    }, 1000);
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-4">
        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-sm font-medium text-slate-500 mb-2">分类</Text>
          <View className="flex-row flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                className={`px-4 py-2 rounded-full ${
                  category === cat ? "bg-indigo-500" : "bg-slate-100"
                }`}
                onPress={() => setCategory(cat)}
              >
                <Text
                  className={`text-sm font-medium ${
                    category === cat ? "text-white" : "text-slate-600"
                  }`}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-sm font-medium text-slate-500 mb-2">标题</Text>
          <TextInput
            className="bg-slate-50 rounded-xl px-3 py-3 text-slate-800"
            placeholder="请输入帖子标题..."
            placeholderTextColor="#94a3b8"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-sm font-medium text-slate-500 mb-2">内容</Text>
          <TextInput
            className="bg-slate-50 rounded-xl px-3 py-3 text-slate-800 min-h-48"
            placeholder="请输入帖子内容..."
            placeholderTextColor="#94a3b8"
            multiline
            value={content}
            onChangeText={setContent}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          className={`bg-indigo-500 rounded-xl p-4 items-center ${
            submitting ? "opacity-50" : ""
          }`}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text className="text-white font-semibold text-base">
            {submitting ? "发布中..." : "发布帖子"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
