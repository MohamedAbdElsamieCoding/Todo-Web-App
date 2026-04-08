import { Edit, Trash2 } from "lucide-react";

interface TodoItemProp {
  task: string;
  isCompleted: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}
const TodoItem = ({
  task,
  isCompleted,
  onToggle,
  onEdit,
  onDelete,
}: TodoItemProp) => {
  return (
    <div className="flex justify-between items-center py-4 px-3 border-b border-primary/20 hover:bg-primary/5 transition-colors group dark:border-primary/40 dark:hover:bg-primary/10">
      <div className="elements-center gap-2">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={onToggle}
          className="w-5 h-5 accent-primary cursor-pointer rounded-md  border-2 border-primary"
        />
        <span
          className={`font-semibold ${isCompleted ? "line-through text-gray-400 dark:text-gray-500" : "text-slate-800 dark:text-slate-200"}`}
        >
          {task}
        </span>
      </div>
      <div className="flex gap-3">
        <button className="cursor-pointer" onClick={onEdit}>
          <Edit className="text-[#CDCDCD] hover:text-primary duration-500 dark:text-gray-500" />
        </button>
        <button className="cursor-pointer" onClick={onDelete}>
          <Trash2 className="text-[#CDCDCD] hover:text-primary duration-500 dark:text-gray-500" />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
