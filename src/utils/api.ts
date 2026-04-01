export const API_BASE = process.env.API_BASE || "https://api.henryiway.com";

export interface Task {
  id: string;
  title: string;
  type: string;
  dueDate: string;
  assignee: string;
  status: "pending" | "in_progress" | "completed";
  description?: string;
  attachment?: string;
}

export interface Regulation {
  id: string;
  code: string;
  title: string;
  category: string;
  content: string;
  relatedTasks?: string[];
}

export interface Post {
  id: string;
  title: string;
  summary: string;
  category: string;
  replyCount: number;
  createdAt: string;
  author: string;
  content?: string;
}

export interface Reply {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  department: string;
  position: string;
  avatar?: string;
  initiatedTasks: number;
  pendingTasks: number;
}

export interface ComplianceStats {
  completionRate: number;
  pendingTasks: number;
  warnings: number;
}

export const fetchComplianceStats = async (): Promise<ComplianceStats> => {
  return {
    completionRate: 78,
    pendingTasks: 5,
    warnings: 2,
  };
};

export const fetchPendingTasks = async (): Promise<Task[]> => {
  return [
    {
      id: "1",
      title: "安全生产检查",
      type: "安全检查",
      dueDate: "2024-01-15",
      assignee: "张三",
      status: "pending",
    },
    {
      id: "2",
      title: "环保设施巡检",
      type: "环保检查",
      dueDate: "2024-01-16",
      assignee: "李四",
      status: "in_progress",
    },
    {
      id: "3",
      title: "劳动防护培训",
      type: "培训",
      dueDate: "2024-01-17",
      assignee: "王五",
      status: "pending",
    },
  ];
};

export const fetchWarnings = async () => {
  return [
    { id: "1", message: "G7设备维护即将到期", level: "warning" },
    { id: "2", message: "环保检测报告待提交", level: "urgent" },
  ];
};

export const fetchTasks = async (status?: string): Promise<Task[]> => {
  const tasks: Task[] = [
    { id: "1", title: "安全生产检查", type: "安全检查", dueDate: "2024-01-15", assignee: "张三", status: "pending" },
    { id: "2", title: "环保设施巡检", type: "环保检查", dueDate: "2024-01-16", assignee: "李四", status: "in_progress" },
    { id: "3", title: "劳动防护培训", type: "培训", dueDate: "2024-01-17", assignee: "王五", status: "completed" },
    { id: "4", title: "应急预案演练", type: "演练", dueDate: "2024-01-18", assignee: "赵六", status: "pending" },
  ];
  if (status && status !== "全部") {
    return tasks.filter((t) => {
      const statusMap: Record<string, string> = {
        待办: "pending",
        进行中: "in_progress",
        已完成: "completed",
      };
      return t.status === statusMap[status];
    });
  }
  return tasks;
};

export const fetchRegulations = async (category?: string): Promise<Regulation[]> => {
  const regulations: Regulation[] = [
    { id: "G4", code: "IWAY-G4", title: "安全生产管理规范", category: "安全", content: "企业安全生产基本要求..." },
    { id: "G5", code: "IWAY-G5", title: "环境保护管理规范", category: "环保", content: "企业环境保护基本要求..." },
    { id: "G6", code: "IWAY-G6", title: "劳动保护管理规范", category: "劳动", content: "企业劳动保护基本要求..." },
    { id: "G7", code: "IWAY-G7", title: "设备维护管理规范", category: "安全", content: "设备维护保养要求..." },
    { id: "G8", code: "IWAY-G8", title: "应急响应管理规范", category: "安全", content: "应急预案与响应流程..." },
    { id: "G9", code: "IWAY-G9", title: "综合合规管理规范", category: "综合", content: "企业综合合规管理要求..." },
  ];
  if (category && category !== "全部") {
    return regulations.filter((r) => r.category === category);
  }
  return regulations;
};

export const fetchPosts = async (category?: string): Promise<Post[]> => {
  const posts: Post[] = [
    { id: "1", title: "安全生产经验分享", summary: "车间安全生产管理经验总结...", category: "安全", replyCount: 12, createdAt: "2小时前", author: "张三" },
    { id: "2", title: "环保设备维护心得", summary: "污水处理设备日常维护要点...", category: "环保", replyCount: 8, createdAt: "5小时前", author: "李四" },
    { id: "3", title: "劳动保护培训体会", summary: "新员工劳动保护培训心得...", category: "劳动", replyCount: 15, createdAt: "1天前", author: "王五" },
    { id: "4", title: "合规管理讨论", summary: "关于G7规范执行的问题...", category: "综合", replyCount: 6, createdAt: "2天前", author: "赵六" },
  ];
  if (category && category !== "全部") {
    return posts.filter((p) => p.category === category);
  }
  return posts;
};

export const fetchPostDetail = async (postId: string): Promise<Post & { replies: Reply[] }> => {
  return {
    id: postId,
    title: "安全生产经验分享",
    summary: "车间安全生产管理经验总结...",
    category: "安全",
    replyCount: 12,
    createdAt: "2小时前",
    author: "张三",
    content: "本文总结了车间安全生产管理的经验，包括：\n\n1. 班前检查制度\n2. 设备维护要点\n3. 隐患排查方法\n4. 应急处理流程",
    replies: [
      { id: "r1", author: "李四", content: "很详细的经验分享！", createdAt: "1小时前" },
      { id: "r2", author: "王五", content: "请问班前检查具体包括哪些内容？", createdAt: "30分钟前" },
    ],
  };
};

export const fetchUserProfile = async (): Promise<User> => {
  return {
    id: "u1",
    name: "张三",
    department: "安全管理部门",
    position: "安全主管",
    avatar: undefined,
    initiatedTasks: 12,
    pendingTasks: 5,
  };
};

export const submitTaskExecution = async (taskId: string, data: { photos: string[]; result: string; attachment?: string }) => {
  return { success: true, aiFeedback: "审核通过" };
};
