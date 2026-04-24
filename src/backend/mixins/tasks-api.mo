import List "mo:core/List";
import Time "mo:core/Time";
import TasksLib "../lib/tasks";
import Types "../types/tasks";

mixin (tasks : List.List<Types.Task>, counter : Types.Counter) {
  /// Create a new task with a title and optional description.
  public shared func createTask(input : Types.CreateTaskInput) : async Types.Task {
    let id = counter.value;
    counter.value += 1;
    TasksLib.createTask(tasks, id, input, Time.now());
  };

  /// Get all tasks.
  public query func getTasks() : async [Types.Task] {
    TasksLib.getAllTasks(tasks);
  };

  /// Update the title and description of an existing task. Returns false if not found.
  public shared func updateTask(id : Types.TaskId, input : Types.UpdateTaskInput) : async Bool {
    TasksLib.updateTask(tasks, id, input);
  };

  /// Toggle the completed status of a task. Returns false if not found.
  public shared func toggleTask(id : Types.TaskId) : async Bool {
    TasksLib.toggleTask(tasks, id);
  };

  /// Delete a task by id. Returns false if not found.
  public shared func deleteTask(id : Types.TaskId) : async Bool {
    TasksLib.deleteTask(tasks, id);
  };
};
