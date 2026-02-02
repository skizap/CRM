"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useProjectStore } from "@/lib/stores/projectStore";
import { getTasksByProject, formatDueDate } from "@/lib/data/mockData";
import type { Task, TaskStatus, TaskPriority } from "@/lib/types/dashboard";
import { List, LayoutGrid } from "lucide-react";

interface TaskListProps {
  projectId?: string;
}

function getPriorityColor(priority: TaskPriority): string {
  switch (priority) {
    case "High":
      return "text-red-500 bg-red-50";
    case "Medium":
      return "text-amber-500 bg-amber-50";
    case "Low":
      return "text-green-500 bg-green-50";
    default:
      return "text-gray-500 bg-gray-50";
  }
}

function getStatusColor(status: TaskStatus): string {
  switch (status) {
    case "Done":
      return "border-green-200 bg-green-50/50";
    case "In Progress":
      return "border-blue-200 bg-blue-50/50";
    case "Backlog":
      return "border-gray-200 bg-gray-50/50";
    default:
      return "border-gray-200";
  }
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function TaskItem({
  task,
  isCompleted,
  onToggle,
}: {
  task: Task;
  isCompleted: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-[var(--radius-sm)] border px-3 py-2.5 text-sm transition-all duration-200",
        getStatusColor(task.status),
        isCompleted && "opacity-60"
      )}
    >
      <Checkbox
        checked={isCompleted}
        onCheckedChange={onToggle}
        aria-label={`Mark ${task.title} as ${isCompleted ? "incomplete" : "complete"}`}
      />
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-[var(--color-text)] transition-all",
            isCompleted && "line-through text-[var(--color-text-secondary)]"
          )}
        >
          {task.title}
        </p>
        <p className="text-xs text-[var(--color-text-secondary)]">
          Due {formatDueDate(task.dueDate)} · {task.assignee}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-medium",
            getPriorityColor(task.priority)
          )}
        >
          {task.priority}
        </span>
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-secondary)]/40 text-xs font-medium text-[var(--color-text)]">
          {getInitials(task.assignee)}
        </div>
      </div>
    </div>
  );
}

function KanbanColumn({
  title,
  tasks,
  taskCompletion,
  onToggle,
}: {
  title: TaskStatus;
  tasks: Task[];
  taskCompletion: Record<string, boolean>;
  onToggle: (taskId: string) => void;
}) {
  const filteredTasks = tasks.filter((task) => task.status === title);

  return (
    <div className="flex flex-col rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-secondary)]/10 p-3">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-medium text-[var(--color-text-secondary)]">{title}</p>
        <span className="rounded-full bg-[var(--color-secondary)]/40 px-2 py-0.5 text-xs text-[var(--color-text)]">
          {filteredTasks.length}
        </span>
      </div>
      <div className="space-y-2">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={cn(
              "rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white p-2.5 text-sm shadow-sm transition-all duration-200",
              taskCompletion[task.id] && "opacity-60"
            )}
          >
            <div className="flex items-start gap-2">
              <Checkbox
                checked={taskCompletion[task.id] || task.completed}
                onCheckedChange={() => onToggle(task.id)}
                className="mt-0.5"
                aria-label={`Mark ${task.title} as ${taskCompletion[task.id] ? "incomplete" : "complete"}`}
              />
              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-[var(--color-text)] transition-all",
                    (taskCompletion[task.id] || task.completed) &&
                      "line-through text-[var(--color-text-secondary)]"
                  )}
                >
                  {task.title}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    {formatDueDate(task.dueDate)}
                  </span>
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 text-[10px] font-medium",
                      getPriorityColor(task.priority)
                    )}
                  >
                    {task.priority}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TaskList({ projectId }: TaskListProps) {
  const { viewState, taskCompletion, toggleTask, setTaskView, setTaskStatusFilter } =
    useProjectStore();

  const tasks = projectId ? getTasksByProject(projectId) : [];

  const filteredTasks =
    viewState.taskStatusFilter === "All"
      ? tasks
      : tasks.filter((task) => task.status === viewState.taskStatusFilter);

  const handleToggle = (taskId: string) => {
    toggleTask(taskId, projectId || "");
  };

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-sm)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <p className="text-sm font-semibold text-[var(--color-text)]">Tasks</p>
          <span className="rounded-full bg-[var(--color-secondary)]/40 px-2 py-0.5 text-xs text-[var(--color-text)]">
            {filteredTasks.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Task Status Filter */}
          <div className="flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border)] p-0.5">
            {(["All", "Backlog", "In Progress", "Done"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setTaskStatusFilter(status)}
                className={cn(
                  "rounded-sm px-2.5 py-1 text-xs transition-colors",
                  viewState.taskStatusFilter === status
                    ? "bg-[var(--color-secondary)]/60 text-[var(--color-text)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                )}
              >
                {status}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border)] p-1">
            <button
              onClick={() => setTaskView("list")}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] transition-colors",
                viewState.taskView === "list"
                  ? "bg-[var(--color-secondary)]/40 text-[var(--color-text)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
              )}
              aria-label="List view"
            >
              <List className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setTaskView("kanban")}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] transition-colors",
                viewState.taskView === "kanban"
                  ? "bg-[var(--color-secondary)]/40 text-[var(--color-text)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
              )}
              aria-label="Kanban view"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center py-8 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">No tasks available for this project</p>
        </div>
      ) : viewState.taskView === "list" ? (
        <div className="mt-4 space-y-2">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              isCompleted={taskCompletion[task.id] ?? task.completed}
              onToggle={() => handleToggle(task.id)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(["Backlog", "In Progress", "Done"] as TaskStatus[]).map((column) => (
            <KanbanColumn
              key={column}
              title={column}
              tasks={tasks}
              taskCompletion={taskCompletion}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
