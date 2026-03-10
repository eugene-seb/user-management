export interface PagedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  perPage: number;
}

export interface ApiError {
  status: number;
  message: string;
  error?: Record<string, string[]>;
}
