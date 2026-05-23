"use client";

import { deleteEmployeeAction } from "@/lib/actions/admin";
import { DeleteButton } from "./delete-button";

export function DeleteEmployeeButton({ id }: { id: string }) {
  return (
    <DeleteButton
      onDelete={() => deleteEmployeeAction(id)}
      redirectTo="/admin/team"
    />
  );
}
