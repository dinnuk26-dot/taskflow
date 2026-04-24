export type TaskId = bigint;

export interface Task {
  id: TaskId;
  title: string;
  description: [] | [string];
  completed: boolean;
  createdAt: bigint;
}

export interface CreateTaskInput {
  title: string;
  description: [] | [string];
}

export interface UpdateTaskInput {
  title: string;
  description: [] | [string];
}

export type TaskFilter = "all" | "active" | "completed";
export type TaskSortOrder = "newest" | "oldest" | "completed-last";
