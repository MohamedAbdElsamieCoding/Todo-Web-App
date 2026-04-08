import "./index.css";
import Home, { type Todo } from "./pages/Home";
import NavBar from "./pages/NavBar";
import AddItemButton from "./components/AddItemButton";
import { useState } from "react";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAddNote = (taskText: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      task: taskText,
      isCompleted: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
      ),
    );
  };

  const updateTodo = (id: number, task: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, task } : todo)),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#fefefe] dark:bg-gray-900 text-slate-900 dark:text-slate-100">
      <nav>
        <NavBar />
      </nav>
      <main className="container mx-auto px-4 relative">
        <Home
          todos={todos}
          onToggle={toggleTodo}
          onUpdateTodo={updateTodo}
          onDelete={deleteTodo}
        />
      </main>
      <AddItemButton onAddNote={handleAddNote} />
    </div>
  );
}

export default App;
