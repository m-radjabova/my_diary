import { FiAlertTriangle, FiTrash2, FiX } from "react-icons/fi";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDestructive?: boolean;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  isDestructive = false,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[1600] flex items-center justify-center px-4">
      <button
        type="button"
        aria-label="Close dialog"
        className="theme-overlay absolute inset-0 backdrop-blur-md"
        onClick={isLoading ? undefined : onCancel}
      />

      <div className="theme-panel-strong relative z-10 w-full max-w-md overflow-hidden rounded-[28px] p-6 shadow-[0_35px_120px_rgba(2,6,23,0.35)] backdrop-blur-2xl">
        <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-rose-500/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                  isDestructive
                    ? "border-rose-400/25 bg-rose-500/12 text-rose-300"
                    : "border-violet-400/25 bg-violet-500/12 text-violet-200"
                }`}
              >
                {isDestructive ? <FiTrash2 className="h-5 w-5" /> : <FiAlertTriangle className="h-5 w-5" />}
              </div>

              <div>
                <p className="theme-text text-lg font-semibold">{title}</p>
                <p className="theme-text-muted mt-2 text-sm leading-6">{description}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={isLoading ? undefined : onCancel}
              className="theme-text-subtle hover:theme-text theme-soft rounded-full p-2 transition"
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="theme-soft theme-text-secondary rounded-xl px-4 py-2.5 text-sm font-medium transition hover:text-[var(--theme-text)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {cancelLabel}
            </button>

            <button
              type="button"
              onClick={onConfirm}
              disabled={isLoading}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
                isDestructive
                  ? "bg-rose-500 hover:bg-rose-400"
                  : "bg-violet-500 hover:bg-violet-400"
              }`}
            >
              {isLoading ? "Deleting..." : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
