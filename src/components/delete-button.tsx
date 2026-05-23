"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteButton({
  label = "Excluir",
  onDelete,
  redirectTo,
}: {
  label?: string;
  onDelete: () => Promise<void>;
  redirectTo: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (!confirm("Confirma a exclusão?")) return;
    setLoading(true);
    try {
      await onDelete();
      router.push(redirectTo);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50"
    >
      {loading ? "Excluindo…" : label}
    </button>
  );
}
