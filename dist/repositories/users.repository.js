import { User } from '../models/user.model.js';
export const usersRepository = {
    async findByEmailWithPassword(email) {
        return User.findOne({ email }).select('+password');
    },
    async findById(id) {
        return User.findById(id);
    },
    async findByIdWithRefreshHash(id) {
        return User.findById(id).select('+refreshTokenHash');
    },
    async create(data) {
        return User.create(data);
    },
    async setRefreshTokenHash(id, refreshTokenHash) {
        await User.findByIdAndUpdate(id, { refreshTokenHash });
    },
};
//# sourceMappingURL=users.repository.js.map