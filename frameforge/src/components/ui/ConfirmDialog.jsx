import Modal from './Modal';

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Delete', danger = true }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <p className="text-surface-300 mb-6">{message}</p>
      <div className="flex justify-end gap-3">
        <button
          onClick={onClose}
          className="px-4 py-2 bg-surface-700 hover:bg-surface-600 text-white rounded-lg text-sm transition-colors cursor-pointer border-none"
        >
          Cancel
        </button>
        <button
          onClick={() => { onConfirm(); onClose(); }}
          className={`px-4 py-2 rounded-lg text-white text-sm transition-colors cursor-pointer border-none ${
            danger ? 'bg-red-600 hover:bg-red-500' : 'bg-primary-600 hover:bg-primary-500'
          }`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
