import { useState } from "react";
import SearchBar from "../components/SearchBar";
import TodoList from "../components/TodoList";
import NoteModal from "../components/NoteModal";

export interface Todo {
  id: number;
  task: string;
  isCompleted: boolean;
}

interface HomeProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onUpdateTodo: (id: number, task: string) => void;
  onDelete: (id: number) => void;
}

const Home = ({ todos, onToggle, onUpdateTodo, onDelete }: HomeProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.task
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesFilter =
      filter === "all"
        ? true
        : filter === "complete"
          ? todo.isCompleted
          : !todo.isCompleted;

    return matchesSearch && matchesFilter;
  });

  const handleEdit = (id: number, task: string) => {
    setEditingId(id);
    setEditingText(task);
  };

  const handleEditApply = (text: string) => {
    if (editingId !== null) {
      onUpdateTodo(editingId, text);
      setEditingId(null);
      setEditingText("");
    }
  };

  const handleEditClose = () => {
    setEditingId(null);
    setEditingText("");
  };

  const handleDelete = (id: number) => {
    if (editingId === id) {
      setEditingId(null);
      setEditingText("");
    }
    onDelete(id);
  };

  return (
    <>
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filter={filter}
        setFilter={setFilter}
      />
      <TodoList todos={filteredTodos} onToggle={onToggle} onEdit={handleEdit} onDelete={handleDelete} />
      {editingId && (
        <NoteModal
          isOpen={true}
          onClose={handleEditClose}
          onApply={handleEditApply}
          initialValue={editingText} // Pass initial value
        />
      )}
    </>
  );
};

export default Home;
