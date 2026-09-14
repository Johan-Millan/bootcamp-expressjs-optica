import { Schema, model } from 'mongoose';
const categorySchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 2,
        maxlength: 60,
    },
    description: {
        type: String,
        trim: true,
        maxlength: 300,
    },
}, { timestamps: true });
export const Category = model('Category', categorySchema);
//# sourceMappingURL=category.model.js.map