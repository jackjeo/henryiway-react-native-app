import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Post } from "../utils/api";

interface PostCardProps {
  post: Post;
  onPress?: () => void;
}

export default function PostCard({ post, onPress }: PostCardProps) {
  return (
    <TouchableOpacity
      className="bg-white rounded-xl p-4 mb-3 shadow-sm"
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View className="flex-row items-center mb-2">
        <View className="bg-indigo-100 px-2 py-1 rounded mr-2">
          <Text className="text-xs font-medium text-indigo-700">{post.category}</Text>
        </View>
        <Text className="text-xs text-slate-400">{post.createdAt}</Text>
      </View>
      <Text className="text-base font-semibold text-slate-800 mb-2" numberOfLines={2}>
        {post.title}
      </Text>
      <Text className="text-sm text-slate-500 mb-3" numberOfLines={2}>
        {post.summary}
      </Text>
      <View className="flex-row items-center justify-between">
        <Text className="text-xs text-slate-400">👤 {post.author}</Text>
        <View className="flex-row items-center">
          <Text className="text-xs text-slate-400">💬 {post.replyCount}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
