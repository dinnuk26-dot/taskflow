import List "mo:core/List";
import Types "types/tasks";
import TasksApi "mixins/tasks-api";

actor {
  let tasks = List.empty<Types.Task>();
  let counter : Types.Counter = { var value = 0 };

  include TasksApi(tasks, counter);
};
