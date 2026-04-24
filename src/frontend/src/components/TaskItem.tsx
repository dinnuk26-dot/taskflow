import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Circle, Loader2, Pencil, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Task } from "../types/task";

interface TaskItemProps {
  task: Task;
  index: number;
  onToggle: (id: bigint) => void;
  onSaveEdit: (id: bigint, title: string, description: string) => void;
  isToggling: boolean;
  isDeleting: boolean;
  isSavingEdit: boolean;
  onRequestDelete: (id: bigint) => void;
}

function formatDate(ns: bigint): string {
  const ms = Number(ns / 1_000_000n);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(ms));
}

export function TaskItem({
  task,
  index,
  onToggle,
  onRequestDelete,
  onSaveEdit,
  isToggling,
  isDeleting,
  isSavingEdit,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(
    task.description.length > 0 ? task.description[0]! : "",
  );
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      titleRef.current?.focus();
      titleRef.current?.select();
    }
  }, [isEditing]);

  const desc = task.description.length > 0 ? task.description[0] : null;

  const handleStartEdit = () => {
    setEditTitle(task.title);
    setEditDesc(task.description.length > 0 ? task.description[0]! : "");
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onSaveEdit(task.id, editTitle.trim(), editDesc.trim());
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditTitle(task.title);
    setEditDesc(task.description.length > 0 ? task.description[0]! : "");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSave();
    }
    if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  if (isEditing) {
    return (
      <div
        data-ocid={`task.item.${index}`}
        className="flex items-start gap-3 px-4 py-3.5 bg-card rounded-xl border border-primary/40 shadow-sm ring-1 ring-primary/20 transition-smooth"
      >
        <div className="mt-1 shrink-0 text-muted-foreground">
          <Circle className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <Input
            ref={titleRef}
            data-ocid={`task.edit_title.input.${index}`}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-8 text-sm font-medium"
            placeholder="Task title"
          />
          <Input
            data-ocid={`task.edit_desc.input.${index}`}
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-8 text-xs text-muted-foreground"
            placeholder="Description (optional)"
          />
          <div className="flex items-center gap-2">
            <Button
              data-ocid={`task.save_button.${index}`}
              size="sm"
              onClick={handleSave}
              disabled={!editTitle.trim() || isSavingEdit}
              className="h-7 text-xs px-3"
            >
              {isSavingEdit && (
                <Loader2 className="w-3 h-3 animate-spin mr-1" />
              )}
              Save
            </Button>
            <Button
              data-ocid={`task.cancel_button.${index}`}
              variant="ghost"
              size="sm"
              onClick={handleCancelEdit}
              className="h-7 text-xs px-2"
            >
              <X className="w-3 h-3 mr-1" />
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      data-ocid={`task.item.${index}`}
      className={`group flex items-start gap-3 px-4 py-3.5 bg-card rounded-xl border transition-smooth hover:shadow-sm ${
        task.completed
          ? "border-border opacity-70 hover:opacity-90"
          : "border-border hover:border-primary/30"
      }`}
    >
      {/* Checkbox toggle */}
      <button
        type="button"
        data-ocid={`task.checkbox.${index}`}
        onClick={() => onToggle(task.id)}
        disabled={isToggling}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        className="mt-0.5 shrink-0 text-muted-foreground hover:text-primary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded disabled:opacity-50"
      >
        {isToggling ? (
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
        ) : task.completed ? (
          <CheckCircle2 className="w-5 h-5 text-accent" />
        ) : (
          <Circle className="w-5 h-5" />
        )}
      </button>

      {/* Task content */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm leading-snug break-words ${
            task.completed ? "task-completed" : "task-active"
          }`}
        >
          {task.title}
        </p>
        {desc && (
          <p className="text-xs text-muted-foreground mt-0.5 break-words line-clamp-2">
            {desc}
          </p>
        )}
        <p className="text-xs text-muted-foreground/60 mt-1.5">
          {formatDate(task.createdAt)}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-smooth">
        <button
          type="button"
          data-ocid={`task.edit_button.${index}`}
          onClick={handleStartEdit}
          aria-label="Edit task"
          className="p-1 text-muted-foreground hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          data-ocid={`task.delete_button.${index}`}
          onClick={() => onRequestDelete(task.id)}
          disabled={isDeleting}
          aria-label="Delete task"
          className="p-1 text-muted-foreground hover:text-destructive transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded disabled:opacity-50"
        >
          {isDeleting ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Trash2 className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
