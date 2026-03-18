export interface PaginationParams {
    page: number;
    perPage: number;
}

export interface PagedResult<T> {
    data: T[];
    total: number;
    page: number;
    perPage: number;
}