import { LoginDto, LoginResponseDto, UserResponseDto } from '../types/user.types';

export interface IAdminService {
  loginAdmin(dto: LoginDto): Promise<LoginResponseDto>;
  getAllCustomers(): Promise<UserResponseDto[]>;
  getAllHomeCooks(): Promise<UserResponseDto[]>;
  toggleUserBlock(userId:string,isBlocked:boolean):Promise<UserResponseDto>
}