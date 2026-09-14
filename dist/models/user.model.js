import { Schema, model } from 'mongoose';
const userSchema = new Schema({
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['admin', 'employee'], default: 'employee' },
    refreshTokenHash: { type: String, select: false, default: null },
}, { timestamps: true });
export const User = model('User', userSchema);
//# sourceMappingURL=user.model.js.map