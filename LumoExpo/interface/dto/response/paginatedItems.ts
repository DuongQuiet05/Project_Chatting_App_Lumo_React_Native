import { PaginationDTO } from "./paginationDTO";

export type PaginatedItems<T> = {
  items: T[];
  pagination: PaginationDTO;
};
