import { api } from "@/lib/api/axios";
import type { BaseResponse } from "@/types/common.types";

export const rolesApi = {
  async create(roleName: string) {
    const { data } = await api.post<BaseResponse<object>>("/api/Roles/Create", null, { params: { roleName } });
    return data;
  },
  async list() {
    const { data } = await api.get<BaseResponse<string[]>>("/api/Roles");
    return data;
  },
  async remove(roleName: string) {
    const { data } = await api.delete<BaseResponse<object>>("/api/Roles", { params: { roleName } });
    return data;
  },
  async addUser(userId: string, roleName: string) {
    const { data } = await api.post<BaseResponse<object>>("/api/Roles/AddUser", null, { params: { userId, roleName } });
    return data;
  },
  async removeUser(userId: string, roleName: string) {
    const { data } = await api.post<BaseResponse<object>>("/api/Roles/RemoveUser", null, { params: { userId, roleName } });
    return data;
  }
};
