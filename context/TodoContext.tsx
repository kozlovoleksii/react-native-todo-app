import { createContext, useState } from "react";

export type Task = {
  id: number;
  title: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "done";
};

export const TodoContext = createContext({
  tasks: [] as Task[],
  addNewTask: (value: Task) => {},
  deleteCompletedTasks: ( ) => {},
  deleteTask: (id: number) => {},
  toggleTaskStatus: (id: number) => {},
});

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);


  function addNewTask(value: Task) {
    setTasks((prev) => [...prev, value]);
  }

  function deleteTask(id: number) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function toggleTaskStatus(id: number) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "pending" ? "done" : "pending" }
          : task
      )
    );
  }

  function deleteCompletedTasks() {
    setTasks((prev) => prev.filter((t) => t.status !== "done"));
  }

  return (
    <TodoContext.Provider
      value={{
        tasks,
        addNewTask,
        deleteTask,
        toggleTaskStatus,
        deleteCompletedTasks,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
