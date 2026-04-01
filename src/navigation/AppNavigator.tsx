import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, View } from "react-native";

import HomeScreen from "../screens/HomeScreen";
import TasksScreen from "../screens/TasksScreen";
import TaskDetailScreen from "../screens/TaskDetailScreen";
import TaskExecutionScreen from "../screens/TaskExecutionScreen";
import RegulationsScreen from "../screens/RegulationsScreen";
import RegulationDetailScreen from "../screens/RegulationDetailScreen";
import DiscussionsScreen from "../screens/DiscussionsScreen";
import PostDetailScreen from "../screens/PostDetailScreen";
import CreatePostScreen from "../screens/CreatePostScreen";
import ProfileScreen from "../screens/ProfileScreen";

export type RootStackParamList = {
  MainTabs: undefined;
  TaskDetail: { taskId: string };
  TaskExecution: { taskId: string };
  RegulationDetail: { regulationId: string };
  PostDetail: { postId: string };
  CreatePost: { category?: string };
};

export type TabParamList = {
  Home: undefined;
  Tasks: undefined;
  Regulations: undefined;
  Discussions: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const TabIcon = ({ name, focused }: { name: string; focused: boolean }) => {
  const icons: Record<string, string> = {
    Home: "🏠",
    Tasks: "📋",
    Regulations: "📖",
    Discussions: "💬",
    Profile: "👤",
  };
  return (
    <Text className={`text-xl ${focused ? "opacity-100" : "opacity-50"}`}>
      {icons[name]}
    </Text>
  );
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => (
          <TabIcon name={route.name} focused={focused} />
        ),
        tabBarActiveTintColor: "#6366f1",
        tabBarInactiveTintColor: "#94a3b8",
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopColor: "#e2e8f0",
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "500",
        },
        headerStyle: {
          backgroundColor: "#ffffff",
        },
        headerTitleStyle: {
          color: "#1e293b",
          fontWeight: "600",
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "首页" }}
      />
      <Tab.Screen
        name="Tasks"
        component={TasksScreen}
        options={{ title: "任务" }}
      />
      <Tab.Screen
        name="Regulations"
        component={RegulationsScreen}
        options={{ title: "法规" }}
      />
      <Tab.Screen
        name="Discussions"
        component={DiscussionsScreen}
        options={{ title: "讨论" }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "我的" }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#ffffff",
        },
        headerTitleStyle: {
          color: "#1e293b",
          fontWeight: "600",
        },
        headerTintColor: "#6366f1",
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TaskDetail"
        component={TaskDetailScreen}
        options={{ title: "任务详情" }}
      />
      <Stack.Screen
        name="TaskExecution"
        component={TaskExecutionScreen}
        options={{ title: "执行任务" }}
      />
      <Stack.Screen
        name="RegulationDetail"
        component={RegulationDetailScreen}
        options={{ title: "法规详情" }}
      />
      <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{ title: "帖子详情" }}
      />
      <Stack.Screen
        name="CreatePost"
        component={CreatePostScreen}
        options={{ title: "发布帖子" }}
      />
    </Stack.Navigator>
  );
}
