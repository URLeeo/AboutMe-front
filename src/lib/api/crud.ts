import { api } from "@/lib/api/axios";
import type { BaseResponse, Pagination, QueryParams } from "@/types/common.types";

export interface CrudApi<TItem, TCreate, TUpdate> {
  list: (params?: QueryParams) => Promise<BaseResponse<Pagination<TItem>>>;
  search: (name: string, params?: QueryParams) => Promise<BaseResponse<Pagination<TItem>>>;
  get: (id: string) => Promise<BaseResponse<TItem>>;
  create: (payload: TCreate) => Promise<BaseResponse<TCreate>>;
  update: (id: string, payload: TUpdate) => Promise<BaseResponse<TUpdate>>;
  remove: (id: string) => Promise<BaseResponse<object>>;
}

export function createCrudApi<TItem, TCreate, TUpdate>(basePath: string): CrudApi<TItem, TCreate, TUpdate> {
  return {
    async list(params = { pageNumber: 1, pageSize: 25, isPaginated: true }) {
      const { data } = await api.get<BaseResponse<Pagination<TItem>>>(`${basePath}/all`, { params });
      return data;
    },
    async search(name, params = { pageNumber: 1, pageSize: 25, isPaginated: true }) {
      const { data } = await api.get<BaseResponse<Pagination<TItem>>>(`${basePath}/search`, { params: { ...params, name } });
      return data;
    },
    async get(id) {
      const { data } = await api.get<BaseResponse<TItem>>(`${basePath}/${id}`);
      return data;
    },
    async create(payload) {
      const { data } = await api.post<BaseResponse<TCreate>>(basePath, payload);
      return data;
    },
    async update(id, payload) {
      const { data } = await api.put<BaseResponse<TUpdate>>(`${basePath}/${id}`, payload);
      return data;
    },
    async remove(id) {
      const { data } = await api.delete<BaseResponse<object>>(`${basePath}/${id}`);
      return data;
    }
  };
}
