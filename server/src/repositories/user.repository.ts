import { UserModel, UserDocument } from '../models/user.model';
import { IUserRepository } from '../interfaces/user.repository.interface';
import { BaseRepository } from './base.repository';

export class UserRepository extends BaseRepository<UserDocument> implements IUserRepository {
  constructor() {
    super(UserModel);
  }

  async findUserByEmail(email: string): Promise<UserDocument | null> {
    return await this.findOne({ email });
  }
}