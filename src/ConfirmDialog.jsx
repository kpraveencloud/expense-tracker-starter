import { useEffect, useRef } from 'react'
import './ConfirmDialog.css'

// Reusable modal for confirmations. Pass cancelLabel={null} to use it as a single-button alert.
function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "OK",
  cancelLabel = "Cancel",
  variant = "default",
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);
  const confirmRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    dialog.showModal();
    confirmRef.current.focus();
    return () => dialog.close();
  }, [open]);

  // Esc fires "cancel"; route it through onCancel so the parent's state stays in control.
  const handleCancelEvent = (e) => {
    e.preventDefault();
    onCancel?.();
  };

  return (
    <dialog ref={dialogRef} className="confirm-dialog" onCancel={handleCancelEvent}>
      {title && <h3>{title}</h3>}
      {message && <p>{message}</p>}
      <div className="confirm-dialog-actions">
        {cancelLabel !== null && (
          <button type="button" className="confirm-dialog-cancel" onClick={onCancel}>
            {cancelLabel}
          </button>
        )}
        <button
          type="button"
          ref={confirmRef}
          className={`confirm-dialog-confirm ${variant === "danger" ? "danger" : ""}`}
          onClick={onConfirm}
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog
