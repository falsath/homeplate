import { UserDocument } from "../models/user.model";

export interface IAdminRepository{
    findByEmail(email:string):Promise<UserDocument|null>;
    findAllCustomers():Promise<UserDocument[]>;
    findAllHomeCooks():Promise<UserDocument[]>;
}