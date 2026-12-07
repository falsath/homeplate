
import { UserModel,UserDocument } from "../models/user.model";


export interface IAdminRepository{
    findByEmail(email:string):Promise<UserDocument|null>;
    findAllCustomers():Promise<UserDocument[]>;
    findAllHomeCooks():Promise<UserDocument[]>;
}
export class AdminRepository implements IAdminRepository{
    async findByEmail(email:string):Promise<UserDocument|null>{
        return await UserModel.findOne({email})
    }

    async findAllCustomers():Promise<UserDocument[]>{
        return await UserModel.find({role:'customer'})
                               .select('-password -otp')
                               .sort({createdAt:-1})
    }

    async findAllHomeCooks():Promise<UserDocument[]>{
        return await UserModel.find({role:'homeCook'})
                               .select('-password -otp')
                               .sort({createdAt:-1});
    }
}

