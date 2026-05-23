"use client";

import { deleteTaskTemplateAction } from "@/lib/actions/admin";
import { DeleteButton } from "./delete-button";

export function DeleteTemplateButton({ id }: { id: string }) {
  return (
    <DeleteButton
      onDelete={() => deleteTaskTemplateAction(id)}
      redirectTo="/admin/task-types"
    />
  );
}
