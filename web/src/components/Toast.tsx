import { useToast } from "@/hooks/useToast";

export function ToastHost() {
  const message = useToast((s) => s.message);
  if (!message) return null;

  return (
    <div className="toast-host" role="status" aria-live="polite">
      <div className="toast-pill">{message}</div>
    </div>
  );
}
