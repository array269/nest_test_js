import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';


@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>
    ) {}

    async create(phone: string, passwordHash: string){
       return this.userModel.create({
        phone,
        passwordHash,
       });
    }

    async findByPhone(phone: string){
        return this.userModel.findOne({ phone });
    }
}
