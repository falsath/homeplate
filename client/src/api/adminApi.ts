
import { axiosInstance} from "./axiosInstance";
import type { ApiResponse,LoginPayload,LoginResponseData } from "../types/auth.types";
import type { AdminUserItem,AdminUserListResponse } from "../types/admin.types";

export  const adminApi={
    login:async (payload:LoginPayload):Promise<ApiResponse<LoginResponseData>>=>{
        const response=await axiosInstance.post<ApiResponse<LoginResponseData>>(
            '/admin/login',
            payload
        );
        return response.data;
    },

    getCustomers:async():Promise<AdminUserListResponse>=>{
        const response=await axiosInstance.get<AdminUserListResponse>('/admin/users');
        return response.data;
    },

    getHomeCooks:async():Promise<AdminUserListResponse>=>{
        const response=await axiosInstance.get<AdminUserListResponse>('/admin/home-cooks');
        return response.data;
    },


    toggleBlockStatus: async (
    userId: string,
    isBlocked: boolean
    ): Promise<ApiResponse<AdminUserItem>> => {
    const response = await axiosInstance.patch<ApiResponse<AdminUserItem>>(
      `/admin/users/${userId}/block`,
      { isBlocked }
    );
    return response.data;
  },
}