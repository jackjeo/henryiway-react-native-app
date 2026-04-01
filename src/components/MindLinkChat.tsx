import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

interface MindLinkChatProps {
  initialMessage?: string;
}

export default function MindLinkChat({ initialMessage }: MindLinkChatProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    initialMessage ? [{ role: "assistant", content: initialMessage }] : []
  );

  return (
    <View className="bg-white rounded-xl p-4 mt-4">
      <View className="flex-row items-center mb-3">
        <Text className="text-2xl mr-2">🤖</Text>
        <Text className="text-base font-semibold text-slate-800">AI 审核反馈</Text>
      </View>
      <View className="border border-slate-200 rounded-xl p-3 mb-3 min-h-32">
        {messages.length === 0 ? (
          <Text className="text-slate-400 text-sm">提交后将显示AI审核结果</Text>
        ) : (
          messages.map((msg, i) => (
            <View
              key={i}
              className={`mb-2 ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <View
                className={`max-w-80 rounded-xl px-3 py-2 ${
                  msg.role === "user" ? "bg-indigo-500 text-white" : "bg-slate-100 text-slate-800"
                }`}
              >
                <Text className="text-sm">{msg.content}</Text>
              </View>
            </View>
          ))
        )}
      </View>
      <View className="flex-row items-center">
        <TextInput
          className="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm"
          placeholder="输入消息..."
          value={input}
          onChangeText={setInput}
          placeholderTextColor="#94a3b8"
        />
      </View>
    </View>
  );
}
