import { useEffect, useRef, useState, type KeyboardEvent } from "react";

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (text: string) => void;
  initialValue?: string;
}
const NoteModal = ({
  isOpen,
  onClose,
  onApply,
  initialValue = "",
}: NoteModalProps) => {
  const [inputValue, setInputValue] = useState<string>(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialValue]);

  if (!isOpen) return null;

  const handleApply = () => {
    if (inputValue.trim() !== "") {
      onApply(inputValue);
      setInputValue("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      handleApply();
    } else if (e.key === "Escape") {
      onClose();
    }
  };
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-sm shadow-2xl transform transition-all">
        <h2 className="text-center font-bold text-xl mb-4 uppercase">
          {initialValue ? "Edit Note" : "New Note"}
        </h2>
        <input
          type="text"
          ref={inputRef}
          placeholder="Input your note..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full p-2 border-2 border-purple-300 rounded outline-none focus:border-purple-600 mb-6 dark:text-black"
        ></input>
        <div className="flex justify-between gap-4">
          <button
            className="flex-1 px-4 py-2 border-2 border-purple-500 text-purple-600 font-bold rounded hover:bg-purple-50 transition-colors dark:text-white dark:hover:bg-purple-900"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="flex-1 px-4 py-2 bg-purple-600 text-white font-bold rounded hover:bg-purple-700 transition-colors"
            onClick={handleApply}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteModal;
