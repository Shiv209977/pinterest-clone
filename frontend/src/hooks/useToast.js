import { useState, useCallback } from "react";

export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg, duration = 2500) => {
    setToast(msg);
    setTimeout(() => setToast(null), duration);
  }, []);

  const ToastEl = toast ? <div className="toast">{toast}</div> : null;

  return { showToast, ToastEl };
}
