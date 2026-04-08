import TodoItem from "./TodoItem";

interface Todo {
  id: number;
  task: string;
  isCompleted: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onEdit: (id: number, task: string) => void;
  onDelete: (id: number) => void;
}

const TodoList = ({ todos, onToggle, onEdit, onDelete }: TodoListProps) => {
  return (
    <>
      <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {todos.length > 0 ? (
          todos.map((todo) => {
            return (
              <TodoItem
                key={todo.id}
                task={todo.task}
                isCompleted={todo.isCompleted}
                onToggle={() => onToggle(todo.id)}
                onEdit={() => onEdit(todo.id, todo.task)}
                onDelete={() => onDelete(todo.id)}
              ></TodoItem>
            );
          })
        ) : (
          <div className="flex flex-col items-center gap-4 pt-4">
            <img
              src="/src/assets/images/Detective-check-footprint 1.png"
              alt="Empty...."
            />
            <p className="text-xl font-medium">Empty...</p>
          </div>
        )}
      </div>
    </>
  );
};
export default TodoList;
