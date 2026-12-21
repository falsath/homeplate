import { UserModel, UserDocument } from '../models/user.model';
import { IAdminRepository } from '../interfaces/admin.repository.interface';
import { BaseRepository } from './base.repository';

export class AdminRepository extends BaseRepository<UserDocument> implements IAdminRepository {
  constructor() {
    super(UserModel);
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return await this.findOne({ email });
  }

  async findAllCustomers(): Promise<UserDocument[]> {
    return await this.model
      .find({ role: 'customer' })
      .select('-password -otp')
      .sort({ createdAt: -1 });
  }

  async findAllHomeCooks(): Promise<UserDocument[]> {
    return await this.model
      .find({ role: 'homeCook' })
      .select('-password -otp')
      .sort({ createdAt: -1 });
  }

  async updateBlockStatus(userId:string,isBlocked:boolean):Promise<UserDocument | null>{
    return await this.model
    .findByIdAndUpdate(
      userId,
      {isBlocked},
      {returnDocument: 'after'}
    )
      .select('-password -otp')

  }
}