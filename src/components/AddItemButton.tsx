import { PlusIcon } from "lucide-react";
import { useState } from "react";
import NoteModal from "./NoteModal";

interface AddItemButtonProps {
  onAddNote: (text: string) => void;
}

const AddItemButton = ({ onAddNote }: AddItemButtonProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModel = () => setIsModalOpen(true);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleApplyNote = (text: string) => {
    onAddNote(text);
    handleCloseModal();
  };

  return (
    <>
      <div className="fixed bottom-8 left-0 right-0 pointer-events-none z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-end">
          <button
            className="pointer-events-auto h-12.5 w-12.5 rounded-full bg-primary flex items-center justify-center text-white shadow-lg cursor-pointer hover:bg-primary/90 transition-all active:scale-95"
            onClick={handleOpenModel}
          >
            <PlusIcon className="dark:text-secondary" />
          </button>
        </div>
      </div>
      <NoteModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onApply={handleApplyNote}
      />
    </>
  );
};

export default AddItemButton;
