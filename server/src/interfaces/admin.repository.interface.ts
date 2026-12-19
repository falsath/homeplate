import { UserDocument } from '../models/user.model';
import { IBaseRepository } from './base.repository.interface';

export interface IAdminRepository extends IBaseRepository<UserDocument> {
  findByEmail(email: string): Promise<UserDocument | null>;
  findAllCustomers(): Promise<UserDocument[]>;
  findAllHomeCooks(): Promise<UserDocument[]>;
  updateBlockStatus(userId:string,isBlocked:boolean):Promise<UserDocument | null>;
}