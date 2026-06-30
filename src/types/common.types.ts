export interface BaseResponse<T> {
  data?: T | null;
  statusCode: number | string;
  message?: string | null;
}

export interface Pagination<T> {
  items: T[];
  totalCount: number;
  pageIndex: number;
  pageSize: number;
  totalPage: number;
}

export interface QueryParams {
  pageNumber?: number;
  pageSize?: number;
  isPaginated?: boolean;
}
