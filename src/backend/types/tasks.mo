module {
  public type TaskId = Nat;

  public type Counter = { var value : Nat };

  public type Task = {
    id : TaskId;
    title : Text;
    description : ?Text;
    completed : Bool;
    createdAt : Int;
  };

  public type CreateTaskInput = {
    title : Text;
    description : ?Text;
  };

  public type UpdateTaskInput = {
    title : Text;
    description : ?Text;
  };
};
