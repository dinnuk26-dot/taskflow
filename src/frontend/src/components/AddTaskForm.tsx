import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateTask } from "../hooks/use-tasks";

export function AddTaskForm() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [showDesc, setShowDesc] = useState(false);
  const createTask = useCreateTask();

  const handleCreate = async () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const prevTitle = title;
    setTitle("");
    setDesc("");
    setShowDesc(false);
    try {
      await createTask.mutateAsync({
        title: trimmed,
        description: desc.trim() ? [desc.trim()] : [],
      });
    } catch {
      toast.error("Failed to create task");
      setTitle(prevTitle);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCreate();
    }
    if (e.key === "Escape") {
      setTitle("");
      setDesc("");
      setShowDesc(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4 space-y-3 shadow-sm">
      <div className="flex gap-2">
        <Input
          data-ocid="task.input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => !showDesc && title.length > 0 && setShowDesc(true)}
          placeholder="Add a new task…"
          className="flex-1 text-sm h-10 font-medium"
          aria-label="New task title"
          autoComplete="off"
        />
        <Button
          type="button"
          data-ocid="task.add_button"
          onClick={handleCreate}
          disabled={!title.trim() || createTask.isPending}
          size="default"
          className="h-10 px-4 shrink-0 gap-1.5"
        >
          {createTask.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">Add task</span>
        </Button>
      </div>

      {(showDesc || desc) && (
        <Input
          data-ocid="task.desc.input"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Description (optional)"
          className="text-sm h-9 text-muted-foreground"
          aria-label="New task description"
        />
      )}

      {!showDesc && !desc && title.length > 0 && (
        <button
          type="button"
          onClick={() => setShowDesc(true)}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded px-0.5"
        >
          + Add description
        </button>
      )}
    </div>
  );
}
