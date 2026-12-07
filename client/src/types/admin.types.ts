import type { ApiResponse,UserRole } from "./auth.types";

export interface AdminUserItem{
    _id:string;
    name:string;
    email:string;
    phone:string;
    role:UserRole;
    isVerified:boolean;
    cookStatus?:'pending'|'approved'|'rejected';
    createdAt:string;
    updatedAt:string;
}
export type AdminUserListResponse=ApiResponse<AdminUserItem[]>