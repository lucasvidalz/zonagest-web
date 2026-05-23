export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PageParams {
  page?: number;
  pageSize?: number;
}

export const DEFAULT_PAGE_SIZE = 20;
export const SELECT_PAGE_SIZE = 100;

export function parsePage(value: string | undefined): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

export function buildPageQuery(params: object = {}): string {
  const p = params as PageParams & Record<string, string | number | undefined | null>;
  const q = new URLSearchParams();
  q.set("page", String(p.page ?? 1));
  q.set("pageSize", String(p.pageSize ?? DEFAULT_PAGE_SIZE));
  for (const [key, value] of Object.entries(p)) {
    if (key === "page" || key === "pageSize") continue;
    if (value != null && value !== "") q.set(key, String(value));
  }
  return `?${q.toString()}`;
}
