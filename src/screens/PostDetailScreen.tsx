import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity, FlatList } from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";

type RouteType = RouteProp<RootStackParamList, "PostDetail">;

export default function PostDetailScreen() {
  const route = useRoute<RouteType>();
  const [replyText, setReplyText] = useState("");

  const post = {
    id: route.params.postId,
    title: "安全生产经验分享",
    category: "安全",
    author: "张三",
    createdAt: "2小时前",
    content: `本文总结了车间安全生产管理的经验，包括：

1. 班前检查制度
每天班前对设备、工具、安全设施进行检查，发现问题及时处理。

2. 设备维护要点
定期对设备进行保养，保持设备良好运行状态。

3. 隐患排查方法
采用日常巡查+专项检查相结合的方式，及时发现和消除隐患。

4. 应急处理流程
制定完善的应急预案，明确各岗位职责。`,
    replies: [
      { id: "r1", author: "李四", content: "很详细的经验分享！", createdAt: "1小时前" },
      { id: "r2", author: "王五", content: "请问班前检查具体包括哪些内容？", createdAt: "30分钟前" },
      { id: "r3", author: "张三", content: "回复王五：主要包括设备状态、电气线路、消防设施等。", createdAt: "15分钟前" },
    ],
  };

  const handleSubmitReply = () => {
    if (!replyText.trim()) return;
    setReplyText("");
  };

  return (
    <View className="flex-1 bg-slate-50">
      <ScrollView className="flex-1">
        <View className="p-4">
          <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <View className="flex-row items-center mb-3">
              <View className="bg-indigo-100 px-3 py-1 rounded-full mr-2">
                <Text className="text-sm text-indigo-700 font-medium">{post.category}</Text>
              </View>
              <Text className="text-sm text-slate-400">{post.createdAt}</Text>
            </View>
            <Text className="text-xl font-bold text-slate-800 mb-3">{post.title}</Text>
            <View className="flex-row items-center mb-4">
              <Text className="text-sm text-slate-500">👤 {post.author}</Text>
            </View>
            <Text className="text-slate-600 leading-6">{post.content}</Text>
          </View>

          <View className="bg-white rounded-2xl p-4 shadow-sm">
            <Text className="text-base font-semibold text-slate-800 mb-3">
              回复 ({post.replies.length})
            </Text>
            {post.replies.map((reply) => (
              <View
                key={reply.id}
                className="py-3 border-b border-slate-100 last:border-0"
              >
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-sm font-medium text-slate-800">{reply.author}</Text>
                  <Text className="text-xs text-slate-400">{reply.createdAt}</Text>
                </View>
                <Text className="text-sm text-slate-600">{reply.content}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      <View className="bg-white border-t border-slate-200 p-4 flex-row items-center">
        <TextInput
          className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-slate-800"
          placeholder="写下你的回复..."
          placeholderTextColor="#94a3b8"
          value={replyText}
          onChangeText={setReplyText}
        />
        <TouchableOpacity
          className="ml-3 bg-indigo-500 rounded-full w-10 h-10 items-center justify-center"
          onPress={handleSubmitReply}
        >
          <Text className="text-white">发送</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
