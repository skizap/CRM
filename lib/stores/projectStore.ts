import { create } from "zustand";
import type { Task, TaskStatus, ProjectStatus, Project } from "@/lib/types/dashboard";
import { mockProjects, getTasksByProject } from "@/lib/data/mockData";

interface ProjectAction {
  action: string;
  timestamp: Date;
  projectId?: string;
  taskId?: string;
}

interface ProjectFilters {
  status: ProjectStatus | "All";
  client: string | "All";
  search: string;
}

interface ProjectViewState {
  view: "grid" | "list";
  taskView: "list" | "kanban";
  taskStatusFilter: TaskStatus | "All";
}

interface ProjectState {
  filters: ProjectFilters;
  viewState: ProjectViewState;
  taskCompletion: Record<string, boolean>;
  actionHistory: ProjectAction[];
  selectedProjectId: string | null;
  projectProgress: Record<string, number>;
}

interface ProjectActions {
  setStatusFilter: (status: ProjectStatus | "All") => void;
  setClientFilter: (client: string | "All") => void;
  setSearchQuery: (search: string) => void;
  clearFilters: () => void;
  toggleTask: (taskId: string, projectId: string) => void;
  setTaskCompletion: (taskId: string, completed: boolean) => void;
  setView: (view: "grid" | "list") => void;
  setTaskView: (view: "list" | "kanban") => void;
  setTaskStatusFilter: (status: TaskStatus | "All") => void;
  setSelectedProject: (projectId: string | null) => void;
  addProjectAction: (action: string, projectId?: string, taskId?: string) => void;
  getFilteredProjects: (projects: { id: string; name: string; status: ProjectStatus; client: { name: string } }[]) => typeof projects;
  getProjectTasks: (tasks: Task[], projectId: string) => Task[];
  getRecentProjectActions: (count?: number) => ProjectAction[];
  updateProjectProgress: (projectId: string, progress: number) => void;
  getProjectProgress: (projectId: string) => number;
  getProjectsWithProgress: () => Project[];
}

const MAX_HISTORY = 10;

export const useProjectStore = create<ProjectState & ProjectActions>((set, get) => ({
  filters: {
    status: "All",
    client: "All",
    search: "",
  },
  viewState: {
    view: "grid",
    taskView: "list",
    taskStatusFilter: "All",
  },
  taskCompletion: {},
  actionHistory: [],
  selectedProjectId: null,
  projectProgress: mockProjects.reduce((acc, project) => {
    acc[project.id] = project.progress;
    return acc;
  }, {} as Record<string, number>),

  setStatusFilter: (status) => {
    set((state) => ({ filters: { ...state.filters, status } }));
    console.log(`[${new Date().toISOString()}] Status filter changed:`, status);
    get().addProjectAction(`Filter by status: ${status}`);
  },

  setClientFilter: (client) => {
    set((state) => ({ filters: { ...state.filters, client } }));
    console.log(`[${new Date().toISOString()}] Client filter changed:`, client);
    get().addProjectAction(`Filter by client: ${client}`);
  },

  setSearchQuery: (search) => {
    set((state) => ({ filters: { ...state.filters, search } }));
    console.log(`[${new Date().toISOString()}] Search query changed:`, search);
  },

  clearFilters: () => {
    set({
      filters: { status: "All", client: "All", search: "" },
    });
    console.log(`[${new Date().toISOString()}] All filters cleared`);
    get().addProjectAction("Cleared all filters");
  },

  toggleTask: (taskId, projectId) => {
    set((state) => {
      const currentState = state.taskCompletion[taskId] ?? false;
      const newState = !currentState;
      console.log(`[${new Date().toISOString()}] Task toggled:`, { taskId, projectId, completed: newState });
      
      // Calculate new progress based on task completion
      const tasks = getTasksByProject(projectId);
      const updatedCompletion = { ...state.taskCompletion, [taskId]: newState };
      const completedTasks = tasks.filter((task) => updatedCompletion[task.id] ?? task.completed).length;
      const computedProgress = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;
      
      return {
        taskCompletion: updatedCompletion,
        projectProgress: { ...state.projectProgress, [projectId]: computedProgress },
      };
    });
    get().addProjectAction(`Task ${get().taskCompletion[taskId] ? "completed" : "reopened"}`, projectId, taskId);
  },

  setTaskCompletion: (taskId, completed) => {
    set((state) => ({
      taskCompletion: { ...state.taskCompletion, [taskId]: completed },
    }));
  },

  setView: (view) => {
    set((state) => ({ viewState: { ...state.viewState, view } }));
    console.log(`[${new Date().toISOString()}] View changed:`, view);
    get().addProjectAction(`Switched to ${view} view`);
  },

  setTaskView: (taskView) => {
    set((state) => ({ viewState: { ...state.viewState, taskView } }));
    console.log(`[${new Date().toISOString()}] Task view changed:`, taskView);
    get().addProjectAction(`Switched to ${taskView} task view`);
  },

  setTaskStatusFilter: (taskStatusFilter) => {
    set((state) => ({ viewState: { ...state.viewState, taskStatusFilter } }));
    console.log(`[${new Date().toISOString()}] Task status filter changed:`, taskStatusFilter);
    get().addProjectAction(`Filter tasks by status: ${taskStatusFilter}`);
  },

  setSelectedProject: (projectId) => {
    set({ selectedProjectId: projectId });
    if (projectId) {
      console.log(`[${new Date().toISOString()}] Project selected:`, projectId);
      get().addProjectAction("Selected project", projectId);
    }
  },

  addProjectAction: (action, projectId?, taskId?) => {
    set((state) => {
      const newAction: ProjectAction = {
        action,
        timestamp: new Date(),
        projectId,
        taskId,
      };
      const updatedHistory = [newAction, ...state.actionHistory].slice(0, MAX_HISTORY);
      console.group(`[Project Action]`);
      console.log("Action:", action);
      console.log("Project ID:", projectId);
      console.log("Task ID:", taskId);
      console.log("Timestamp:", newAction.timestamp.toISOString());
      console.groupEnd();
      return { actionHistory: updatedHistory };
    });
  },

  getFilteredProjects: (projects) => {
    const { filters } = get();
    return projects.filter((project) => {
      const matchesStatus = filters.status === "All" || project.status === filters.status;
      const matchesClient = filters.client === "All" || project.client.name === filters.client;
      const matchesSearch =
        filters.search === "" || project.name.toLowerCase().includes(filters.search.toLowerCase());
      return matchesStatus && matchesClient && matchesSearch;
    });
  },

  getProjectTasks: (tasks, projectId) => {
    const { viewState } = get();
    let filteredTasks = tasks.filter((task) => task.projectId === projectId);
    if (viewState.taskStatusFilter !== "All") {
      filteredTasks = filteredTasks.filter((task) => task.status === viewState.taskStatusFilter);
    }
    return filteredTasks;
  },

  getRecentProjectActions: (count = 5) => {
    return get().actionHistory.slice(0, count);
  },

  updateProjectProgress: (projectId, progress) => {
    set((state) => ({
      projectProgress: { ...state.projectProgress, [projectId]: progress },
    }));
    console.log(`[${new Date().toISOString()}] Project progress updated:`, { projectId, progress });
    get().addProjectAction(`Updated progress to ${progress}%`, projectId);
  },

  getProjectProgress: (projectId) => {
    return get().projectProgress[projectId] ?? 0;
  },

  getProjectsWithProgress: () => {
    const { projectProgress } = get();
    return mockProjects.map((project) => ({
      ...project,
      progress: projectProgress[project.id] ?? project.progress,
    }));
  },
}));
