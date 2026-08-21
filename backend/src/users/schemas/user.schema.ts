import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type UserDocument = User & Document;

export enum AuthProvider {
  GUEST = 'guest',
  GOOGLE = 'google',
}

@Schema({ timestamps: true })
export class User {
  _id: Types.ObjectId;

  @Prop({ required: true, trim: true })
  fullName: string;

  @Prop({ trim: true })
  username?: string;

  @Prop({ trim: true, lowercase: true })
  email?: string;

  @Prop({ trim: true, default: 'Designer' })
  title?: string;

  @Prop()
  avatarUrl?: string;

  @Prop({ enum: AuthProvider, default: AuthProvider.GUEST })
  provider: AuthProvider;

  // Persisted UI preferences so theme/color survive re-login on a new device.
  @Prop({ enum: ['light', 'dark'], default: 'light' })
  theme: 'light' | 'dark';

  @Prop({
    enum: ['amber', 'blue', 'pink', 'rose', 'emerald', 'black'],
    default: 'blue',
  })
  colorMode: 'amber' | 'blue' | 'pink' | 'rose' | 'emerald' | 'black';
}

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index(
  { email: 1 },
  {
    name: 'email_unique',
    unique: true,
    partialFilterExpression: { email: { $type: 'string' } },
  },
);
