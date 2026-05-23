import { fetchEmployees } from "@/lib/api/employees";
import { fetchUsers } from "@/lib/api/users";
import type { EmployeeWithUser } from "@/lib/api/types";
import type { PageParams } from "@/lib/api/pagination";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";

export async function loadEmployeesWithUsers(
  token: string,
  params: PageParams = {},
): Promise<{ items: EmployeeWithUser[]; totalCount: number; page: number; pageSize: number; totalPages: number }> {
  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 20;
  const [empPage, userPage] = await Promise.all([
    fetchEmployees(token, { page, pageSize }),
    fetchUsers(token, { page: 1, pageSize: SELECT_PAGE_SIZE }).catch(() => ({
      items: [],
      totalCount: 0,
      page: 1,
      pageSize: SELECT_PAGE_SIZE,
      totalPages: 0,
    })),
  ]);
  const byId = new Map(userPage.items.map((u) => [u.id, u]));
  const items = empPage.items
    .map((employee) => {
      const user = byId.get(employee.userId);
      if (!user) return null;
      return { employee, user };
    })
    .filter((x): x is EmployeeWithUser => x !== null);

  return {
    items,
    totalCount: empPage.totalCount,
    page: empPage.page,
    pageSize: empPage.pageSize,
    totalPages: empPage.totalPages,
  };
}
