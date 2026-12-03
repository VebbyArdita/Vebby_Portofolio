"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={title}
      className="no-print m-auto max-h-[85vh] w-[92vw] max-w-2xl rounded-3xl bg-white p-0 text-neutral-900 backdrop:bg-black/70"
    >
      <div className="p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-xl font-extrabold">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="cursor-pointer rounded-full bg-neutral-100 p-2 hover:bg-neutral-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
