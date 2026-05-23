"use client";

import { deleteEnvironmentAction } from "@/lib/actions/admin";
import { DeleteButton } from "./delete-button";

export function DeleteEnvironmentButton({ id }: { id: string }) {
  return (
    <DeleteButton
      onDelete={() => deleteEnvironmentAction(id)}
      redirectTo="/admin/environments"
    />
  );
}
