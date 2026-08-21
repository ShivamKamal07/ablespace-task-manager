import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AuthProvider, User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async createGuest(fullName: string): Promise<UserDocument> {
    return this.userModel.create({
      fullName,
      username: fullName.split(' ')[0]?.toLowerCase() || 'guest',
      provider: AuthProvider.GUEST,
    });
  }

  async findById(id: string): Promise<UserDocument> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('User not found');
    }
    const user = await this.userModel.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async updateProfile(
    id: string,
    updates: Partial<Pick<User, 'fullName' | 'username' | 'title' | 'email'>>,
  ): Promise<UserDocument> {
    const user = await this.userModel.findByIdAndUpdate(id, updates, { new: true });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async updatePreferences(
    id: string,
    updates: Partial<Pick<User, 'theme' | 'colorMode'>>,
  ): Promise<UserDocument> {
    const user = await this.userModel.findByIdAndUpdate(id, updates, { new: true });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}
