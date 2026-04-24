import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CreateTaskInput, Task, UpdateTaskInput } from "../types/task";

const TASKS_KEY = ["tasks"] as const;

// Typed actor interface matching the backend contract
interface TaskActor {
  getTasks: () => Promise<Task[]>;
  createTask: (input: CreateTaskInput) => Promise<Task>;
  updateTask: (id: bigint, input: UpdateTaskInput) => Promise<boolean>;
  toggleTask: (id: bigint) => Promise<boolean>;
  deleteTask: (id: bigint) => Promise<boolean>;
}

export function useGetTasks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Task[]>({
    queryKey: TASKS_KEY,
    queryFn: async () => {
      if (!actor) return [];
      return (actor as unknown as TaskActor).getTasks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTask() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<Task, Error, CreateTaskInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return (actor as unknown as TaskActor).createTask(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TASKS_KEY });
    },
  });
}

export function useUpdateTask() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, { id: bigint; input: UpdateTaskInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not available");
      return (actor as unknown as TaskActor).updateTask(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TASKS_KEY });
    },
  });
}

interface ToggleContext {
  previous: Task[] | undefined;
}

export function useToggleTask() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, bigint, ToggleContext>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return (actor as unknown as TaskActor).toggleTask(id);
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: TASKS_KEY });
      const previous = queryClient.getQueryData<Task[]>(TASKS_KEY);
      queryClient.setQueryData<Task[]>(TASKS_KEY, (old = []) =>
        old.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
      );
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(TASKS_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: TASKS_KEY });
    },
  });
}

interface DeleteContext {
  previous: Task[] | undefined;
}

export function useDeleteTask() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, bigint, DeleteContext>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return (actor as unknown as TaskActor).deleteTask(id);
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: TASKS_KEY });
      const previous = queryClient.getQueryData<Task[]>(TASKS_KEY);
      queryClient.setQueryData<Task[]>(TASKS_KEY, (old = []) =>
        old.filter((t) => t.id !== id),
      );
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(TASKS_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: TASKS_KEY });
    },
  });
}
