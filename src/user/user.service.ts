import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "./schema/user.schema";
import { isValidObjectId, Model } from "mongoose";
import { ISuccessResponse } from "src/interface/success-respons";
import { getSuccessRes } from "src/utils/getSuccessResponse";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";

@Injectable()
export class UserService {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<User>,
    ) { }

    async create(createUserDto: CreateUserDto): Promise<ISuccessResponse> {
        const newUser = await this.userModel.create(createUserDto)

        return getSuccessRes(newUser, 201)
    }

    async findAll(): Promise<ISuccessResponse> {
        const user = await this.userModel
            .find()
            .populate('order')
            .populate('reviws')

        return getSuccessRes(user)
    }

    async findOne(id: string): Promise<ISuccessResponse> {
        if (!isValidObjectId(id)) {
            throw new NotFoundException('Invalid user id')
        }

        const user = await this.userModel
            .findById(id)
            .populate('order')
            .populate('reviws')

        if (!user) {
            throw new NotFoundException('User not found')
        }

        return getSuccessRes(user)
    }

    async update(id: string, updateUserDto: UpdateUserDto): Promise<ISuccessResponse> {
        if (!isValidObjectId(id)) {
            throw new NotFoundException('Invalid user id')
        }

        const user = await this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true })

        if (!user) {
            throw new NotFoundException('User not found')
        }

        return getSuccessRes(user)
    }

    async remove(id: string): Promise<ISuccessResponse> {
        if (!isValidObjectId(id)) {
            throw new NotFoundException('Invalid user id')
        }

        const deleteUser = await this.userModel.findByIdAndDelete(id)

        if (!deleteUser) {
            throw new NotFoundException('user not found')
        }

        return getSuccessRes({})
    }
}