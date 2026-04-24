import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Task {
    id: TaskId;
    title: string;
    createdAt: bigint;
    completed: boolean;
    description?: string;
}
export interface UpdateTaskInput {
    title: string;
    description?: string;
}
export type TaskId = bigint;
export interface CreateTaskInput {
    title: string;
    description?: string;
}
export interface backendInterface {
    createTask(input: CreateTaskInput): Promise<Task>;
    deleteTask(id: TaskId): Promise<boolean>;
    getTasks(): Promise<Array<Task>>;
    toggleTask(id: TaskId): Promise<boolean>;
    updateTask(id: TaskId, input: UpdateTaskInput): Promise<boolean>;
}
