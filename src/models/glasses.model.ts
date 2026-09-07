import { Schema, model, type Document, type Types } from 'mongoose';

export interface IGlasses extends Document {
  name: string;
  brand: string;
  category: Types.ObjectId;
  price: number;
  stock: number;
  material?: string;
  createdAt: Date;
  updatedAt: Date;
}

const glassesSchema = new Schema<IGlasses>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    brand: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    material: {
      type: String,
      trim: true,
      enum: ['acetato', 'metal', 'titanio', 'tr90', 'otro'],
      default: 'otro',
    },
  },
  { timestamps: true }
);

export const Glasses = model<IGlasses>('Glasses', glassesSchema);
