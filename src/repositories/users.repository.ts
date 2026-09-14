import { User, type IUser } from '../models/user.model.js';
import type { RegisterInput } from '../schemas/auth.schema.js';

export const usersRepository = {
  async findByEmailWithPassword(email: string): Promise<IUser | null> {
    return User.findOne({ email }).select('+password');
  },
  async findById(id: string): Promise<IUser | null> {
    return User.findById(id);
  },
  async findByIdWithRefreshHash(id: string): Promise<IUser | null> {
    return User.findById(id).select('+refreshTokenHash');
  },
  async create(data: RegisterInput & { password: string }): Promise<IUser> {
    return User.create(data);
  },
  async setRefreshTokenHash(id: string, refreshTokenHash: string | null): Promise<void> {
    await User.findByIdAndUpdate(id, { refreshTokenHash });
  },
};