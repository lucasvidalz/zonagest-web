import { fetchEmployees } from "@/lib/api/employees";
import { fetchUsers } from "@/lib/api/users";
import type { EmployeeWithUser } from "@/lib/api/types";

export async function loadEmployeesWithUsers(token: string): Promise<EmployeeWithUser[]> {
  const [employees, users] = await Promise.all([
    fetchEmployees(token),
    fetchUsers(token).catch(() => [] as Awaited<ReturnType<typeof fetchUsers>>),
  ]);
  const byId = new Map(users.map((u) => [u.id, u]));
  return employees
    .map((employee) => {
      const user = byId.get(employee.userId);
      if (!user) return null;
      return { employee, user };
    })
    .filter((x): x is EmployeeWithUser => x !== null);
}
