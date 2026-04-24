import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ListTodo } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AddTaskForm } from "../components/AddTaskForm";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { TaskFilters } from "../components/TaskFilters";
import { TaskItem } from "../components/TaskItem";
import {
  useDeleteTask,
  useGetTasks,
  useToggleTask,
  useUpdateTask,
} from "../hooks/use-tasks";
import type { Task, TaskFilter, TaskSortOrder } from "../types/task";

function sortTasks(tasks: Task[], order: TaskSortOrder): Task[] {
  return [...tasks].sort((a, b) => {
    if (order === "completed-last") {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
    }
    const aTime = Number(a.createdAt);
    const bTime = Number(b.createdAt);
    return order === "oldest" ? aTime - bTime : bTime - aTime;
  });
}

export default function TasksPage() {
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<TaskSortOrder>("newest");
  const [togglingId, setTogglingId] = useState<bigint | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);
  const [savingEditId, setSavingEditId] = useState<bigint | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<bigint | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const { data: tasks = [], isLoading } = useGetTasks();
  const toggleTask = useToggleTask();
  const deleteTask = useDeleteTask();
  const updateTask = useUpdateTask();

  const counts = useMemo(
    () => ({
      total: tasks.length,
      active: tasks.filter((t) => !t.completed).length,
      completed: tasks.filter((t) => t.completed).length,
    }),
    [tasks],
  );

  const filtered = useMemo(() => {
    let result = tasks;
    if (filter === "active") result = result.filter((t) => !t.completed);
    else if (filter === "completed") result = result.filter((t) => t.completed);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.description.length > 0 &&
            t.description[0]!.toLowerCase().includes(q)),
      );
    }
    return sortTasks(result, sortOrder);
  }, [tasks, filter, search, sortOrder]);

  const handleToggle = async (id: bigint) => {
    setTogglingId(id);
    try {
      await toggleTask.mutateAsync(id);
    } catch {
      toast.error("Failed to update task");
    } finally {
      setTogglingId(null);
    }
  };

  const handleRequestDelete = (id: bigint) => {
    setPendingDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return;
    const id = pendingDeleteId;
    setPendingDeleteId(null);
    setDeletingId(id);
    try {
      await deleteTask.mutateAsync(id);
      toast.success("Task deleted");
    } catch {
      toast.error("Failed to delete task");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveEdit = async (
    id: bigint,
    title: string,
    description: string,
  ) => {
    setSavingEditId(id);
    try {
      await updateTask.mutateAsync({
        id,
        input: { title, description: description ? [description] : [] },
      });
      toast.success("Task updated");
    } catch {
      toast.error("Failed to update task");
    } finally {
      setSavingEditId(null);
    }
  };

  const handleClearCompleted = async () => {
    setShowClearConfirm(false);
    const completed = tasks.filter((t) => t.completed);
    const results = await Promise.allSettled(
      completed.map((t) => deleteTask.mutateAsync(t.id)),
    );
    const failed = results.filter((r) => r.status === "rejected").length;
    if (failed > 0) toast.error(`Failed to clear ${failed} task(s)`);
    else toast.success(`Cleared ${completed.length} completed task(s)`);
  };

  return (
    <div data-ocid="tasks.page" className="space-y-5">
      {/* Add task form */}
      <AddTaskForm />

      {/* Filters + search + sort */}
      <TaskFilters
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        counts={counts}
      />

      {/* Clear completed */}
      {counts.completed > 0 && (
        <div className="flex justify-end">
          <Button
            data-ocid="task.clear_completed.button"
            variant="ghost"
            size="sm"
            onClick={() => setShowClearConfirm(true)}
            className="text-xs text-muted-foreground hover:text-destructive h-7"
          >
            Clear {counts.completed} completed
          </Button>
        </div>
      )}

      {/* Task list */}
      {isLoading ? (
        <div data-ocid="tasks.loading_state" className="space-y-2.5">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          data-ocid="tasks.empty_state"
          className="flex flex-col items-center justify-center py-16 text-center space-y-3"
        >
          <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
            <ListTodo className="w-7 h-7 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              {search
                ? `No tasks match "${search}"`
                : filter === "completed"
                  ? "No completed tasks yet"
                  : filter === "active"
                    ? "No active tasks — nice work!"
                    : "No tasks yet"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {search
                ? "Try a different search term"
                : filter === "all"
                  ? "Add your first task above to get started"
                  : "Switch to All to see all your tasks"}
            </p>
          </div>
        </div>
      ) : (
        <div data-ocid="tasks.list" className="space-y-2">
          {filtered.map((task, i) => (
            <TaskItem
              key={String(task.id)}
              task={task}
              index={i + 1}
              onToggle={handleToggle}
              onSaveEdit={handleSaveEdit}
              onRequestDelete={handleRequestDelete}
              isToggling={togglingId === task.id}
              isDeleting={deletingId === task.id}
              isSavingEdit={savingEditId === task.id}
            />
          ))}
        </div>
      )}

      {/* Delete confirmation */}
      {pendingDeleteId !== null && (
        <ConfirmDialog
          title="Delete task?"
          description="This task will be permanently deleted and cannot be recovered."
          confirmLabel="Delete"
          isDestructive
          onConfirm={handleConfirmDelete}
          onCancel={() => setPendingDeleteId(null)}
          isPending={deletingId !== null}
        />
      )}

      {/* Clear completed confirmation */}
      {showClearConfirm && (
        <ConfirmDialog
          title="Clear all completed tasks?"
          description={`You are about to delete ${counts.completed} completed task${counts.completed > 1 ? "s" : ""}. This cannot be undone.`}
          confirmLabel="Clear all"
          isDestructive
          onConfirm={handleClearCompleted}
          onCancel={() => setShowClearConfirm(false)}
        />
      )}
    </div>
  );
}
