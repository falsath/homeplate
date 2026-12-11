import { UserModel,UserDocument } from "../models/user.model";
import { UserInterface } from "../types/user.types";


export interface IUserRepository{
    create(userData:Partial<UserInterface>):Promise<UserDocument>;
    findUserByEmail(email:string):Promise<UserDocument|null>;
    findUserById(id:string):Promise<UserDocument|null>;
    update(id:string,updateData:Partial<UserInterface>):Promise<UserDocument|null>;
}