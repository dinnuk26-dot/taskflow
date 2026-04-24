import List "mo:core/List";
import Types "../types/tasks";

module {
  public func createTask(
    tasks : List.List<Types.Task>,
    nextId : Nat,
    input : Types.CreateTaskInput,
    now : Int,
  ) : Types.Task {
    let task : Types.Task = {
      id = nextId;
      title = input.title;
      description = input.description;
      completed = false;
      createdAt = now;
    };
    tasks.add(task);
    task;
  };

  public func getTask(tasks : List.List<Types.Task>, id : Types.TaskId) : ?Types.Task {
    tasks.find(func(t) { t.id == id });
  };

  public func getAllTasks(tasks : List.List<Types.Task>) : [Types.Task] {
    tasks.toArray();
  };

  public func updateTask(
    tasks : List.List<Types.Task>,
    id : Types.TaskId,
    input : Types.UpdateTaskInput,
  ) : Bool {
    var found = false;
    tasks.mapInPlace(
      func(t) {
        if (t.id == id) {
          found := true;
          { t with title = input.title; description = input.description };
        } else {
          t;
        };
      }
    );
    found;
  };

  public func toggleTask(tasks : List.List<Types.Task>, id : Types.TaskId) : Bool {
    var found = false;
    tasks.mapInPlace(
      func(t) {
        if (t.id == id) {
          found := true;
          { t with completed = not t.completed };
        } else {
          t;
        };
      }
    );
    found;
  };

  public func deleteTask(tasks : List.List<Types.Task>, id : Types.TaskId) : Bool {
    let sizeBefore = tasks.size();
    let filtered = tasks.filter(func(t) { t.id != id });
    tasks.clear();
    tasks.append(filtered);
    tasks.size() < sizeBefore;
  };
};
