import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";
import type { TaskFilter, TaskSortOrder } from "../types/task";

interface TaskCountsProps {
  total: number;
  active: number;
  completed: number;
}

interface TaskFiltersProps {
  filter: TaskFilter;
  onFilterChange: (f: TaskFilter) => void;
  search: string;
  onSearchChange: (s: string) => void;
  sortOrder: TaskSortOrder;
  onSortChange: (s: TaskSortOrder) => void;
  counts: TaskCountsProps;
}

const FILTERS: { value: TaskFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export function TaskFilters({
  filter,
  onFilterChange,
  search,
  onSearchChange,
  sortOrder,
  onSortChange,
  counts,
}: TaskFiltersProps) {
  return (
    <div className="space-y-3">
      {/* Count badges */}
      <div className="flex items-center gap-2 flex-wrap">
        <Badge
          data-ocid="task.count.all"
          variant={filter === "all" ? "default" : "secondary"}
          className="cursor-pointer transition-colors duration-200 select-none"
          onClick={() => onFilterChange("all")}
        >
          All: {counts.total}
        </Badge>
        <Badge
          data-ocid="task.count.active"
          variant={filter === "active" ? "default" : "secondary"}
          className="cursor-pointer transition-colors duration-200 select-none"
          onClick={() => onFilterChange("active")}
        >
          Active: {counts.active}
        </Badge>
        <Badge
          data-ocid="task.count.completed"
          variant={filter === "completed" ? "default" : "secondary"}
          className="cursor-pointer transition-colors duration-200 select-none bg-accent/10 text-accent border-accent/20 hover:bg-accent/20"
          onClick={() => onFilterChange("completed")}
        >
          Completed: {counts.completed}
        </Badge>
      </div>

      {/* Filter tabs + sort */}
      <div className="flex items-center gap-2 flex-wrap">
        <div
          role="tablist"
          aria-label="Task filter"
          className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg"
        >
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="tab"
              data-ocid={`task.filter.${value}`}
              aria-selected={filter === value}
              onClick={() => onFilterChange(value)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                filter === value
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="ml-auto">
          <Select value={sortOrder} onValueChange={onSortChange}>
            <SelectTrigger
              data-ocid="task.sort.select"
              className="h-8 text-xs w-40 bg-card border-border"
            >
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="oldest">Oldest first</SelectItem>
              <SelectItem value="completed-last">Completed last</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
        <Input
          data-ocid="task.search_input"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks…"
          className="pl-9 pr-9 text-sm h-9 bg-card"
          aria-label="Search tasks"
        />
        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
