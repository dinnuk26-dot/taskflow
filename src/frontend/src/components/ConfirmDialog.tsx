import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

interface ConfirmDialogProps {
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDestructive?: boolean;
  isPending?: boolean;
}

export function ConfirmDialog({
  title,
  description,
  confirmLabel = "Confirm",
  onConfirm,
  onCancel,
  isDestructive = false,
  isPending = false,
}: ConfirmDialogProps) {
  return (
    <dialog
      data-ocid="confirm.dialog"
      open
      aria-labelledby="confirm-title"
      aria-describedby="confirm-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm m-0 max-w-none w-full h-full border-0"
      onKeyDown={(e) => e.key === "Escape" && onCancel()}
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div className="bg-card border border-border rounded-xl shadow-lg w-full max-w-sm p-6 space-y-4 animate-in fade-in-0 zoom-in-95 duration-150">
        <div className="flex items-start gap-3">
          {isDestructive && (
            <div className="shrink-0 w-9 h-9 rounded-full bg-destructive/10 flex items-center justify-center mt-0.5">
              <AlertTriangle className="w-4 h-4 text-destructive" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h2
              id="confirm-title"
              className="font-display font-semibold text-base text-foreground leading-snug"
            >
              {title}
            </h2>
            <p
              id="confirm-desc"
              className="text-sm text-muted-foreground mt-1 leading-relaxed"
            >
              {description}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <Button
            data-ocid="confirm.cancel_button"
            variant="outline"
            size="sm"
            onClick={onCancel}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            data-ocid="confirm.confirm_button"
            variant={isDestructive ? "destructive" : "default"}
            size="sm"
            onClick={onConfirm}
            disabled={isPending}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
