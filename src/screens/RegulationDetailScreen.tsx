import React from "react";
import { View, Text, ScrollView } from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";

type RouteType = RouteProp<RootStackParamList, "RegulationDetail">;

export default function RegulationDetailScreen() {
  const route = useRoute<RouteType>();

  const regulation = {
    id: route.params.regulationId,
    code: "IWAY-G4",
    title: "安全生产管理规范",
    category: "安全",
    content: `一、总则

第一条 为了加强企业安全生产管理，预防和减少生产安全事故，保障员工生命财产安全，根据《安全生产法》等法律法规，制定本规范。

二、安全生产责任

第二条 企业主要负责人是安全生产第一责任人，对安全生产工作全面负责。

第三条 各部门负责人对本部门安全生产工作负责，确保安全生产责任制落实。

三、安全管理制度

第四条 企业应建立健全安全生产管理制度，包括：
（一）安全生产责任制度
（二）安全生产教育培训制度
（三）安全隐患排查治理制度
（四）应急救援管理制度

四、附则

本规范自发布之日起施行，由安全管理部门负责解释。`,
    relatedTasks: [
      { id: "1", title: "安全生产检查", status: "pending" },
      { id: "2", title: "消防设备巡检", status: "completed" },
    ],
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-4">
        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <View className="flex-row items-center mb-3">
            <View className="bg-indigo-100 px-3 py-1 rounded-full mr-2">
              <Text className="text-sm text-indigo-700 font-medium">{regulation.code}</Text>
            </View>
            <View className="bg-slate-100 px-3 py-1 rounded-full">
              <Text className="text-sm text-slate-600">{regulation.category}</Text>
            </View>
          </View>
          <Text className="text-xl font-bold text-slate-800">{regulation.title}</Text>
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="text-base font-semibold text-slate-800 mb-3">法规内容</Text>
          <Text className="text-slate-600 leading-6">{regulation.content}</Text>
        </View>

        {regulation.relatedTasks && regulation.relatedTasks.length > 0 && (
          <View className="bg-white rounded-2xl p-4 shadow-sm">
            <Text className="text-base font-semibold text-slate-800 mb-3">相关任务</Text>
            {regulation.relatedTasks.map((task) => (
              <View
                key={task.id}
                className="flex-row items-center justify-between py-2 border-b border-slate-100 last:border-0"
              >
                <Text className="text-slate-800">{task.title}</Text>
                <View
                  className={`px-2 py-1 rounded-full ${
                    task.status === "completed" ? "bg-green-100" : "bg-amber-100"
                  }`}
                >
                  <Text
                    className={`text-xs ${
                      task.status === "completed" ? "text-green-700" : "text-amber-700"
                    }`}
                  >
                    {task.status === "completed" ? "已完成" : "待执行"}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}
