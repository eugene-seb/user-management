export interface PaginationParams {
    page: number;
    perPage: number;
}

export interface PageResult<T> {
    data: T[];
    total: number;
    page: number;
    perPage: number;
}