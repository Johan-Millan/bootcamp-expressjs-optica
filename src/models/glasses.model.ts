import { Schema, model, Document, Types } from "mongoose";

export interface IGlasses extends Document {
  name: string;
  brand: string;
  category: Types.ObjectId;
  price: number;
  stock: number;
  owner: Types.ObjectId; // usuario que lo creó -> usado para regla "dueño o admin"
}

const glassesSchema = new Schema<IGlasses>(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const Glasses = model<IGlasses>("Glasses", glassesSchema);
