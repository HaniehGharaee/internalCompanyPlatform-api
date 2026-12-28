import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
import { UserRole } from '../enms/user-role.enum';
import { UserStatus } from '../enms/user-status.enum';

export type UserDocument = HydratedDocument<UserEntity>;
@Schema({ timestamps: true })
export class UserEntity {
  @Prop({ maxlength: 50, required: true, trim:true })
  firstName!: string;

  @Prop({ maxlength: 100, required: true, trim:true })
  lastName!: string;

  @Prop({
    unique: true,
    minlength: 10,
    maxlength: 10,
    required: true,
  })
  nationalId!: string;

  @Prop({
    unique: true,
    required: true,
    trim: true,
  })
  phoneNumber!: string;

  @Prop({
    required: true,
  })
  passwordHash!: string;

  @Prop({
    unique: true,
    required: true,
    trim: true,
    lowercase: true,
  })
  username!: string;

  @Prop({ trim: true, lowercase: true })
  email?: string;

  @Prop({
    type: String,
    enum: Object.values(UserRole),
    required: true,
  })
  role!: UserRole;

  @Prop({
    type: String,
    enum: Object.values(UserStatus),
    required: true,
    default: UserStatus.INACTIVE,
  })
  status!: UserStatus;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Company' })
  companyId?: Types.ObjectId;
}

export const UserSchema = SchemaFactory.createForClass(UserEntity);

UserSchema.index(
  { email: 1 },
  {
    unique: true,
    partialFilterExpression: {
      email: { $type: 'string' },
    },
  },
);