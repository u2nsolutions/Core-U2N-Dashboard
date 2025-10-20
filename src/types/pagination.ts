export interface IPaginationResult<T> {
  data: T[];
  meta: IMeta;
}

export interface IPaginationOptions {
  page: number;
  limit: number;
}

export interface IMeta extends IPaginationOptions {
  total: number;
  totalPages: number;
}
