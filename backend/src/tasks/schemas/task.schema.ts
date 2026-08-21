import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TaskDocument = Task & Document;

export enum TaskStatus {
  TODO = 'todo',
  DOING = 'doing',
  COMPLETED = 'completed',
  ON_HOLD = 'on_hold',
}

export enum TaskPriority {
  NO_PRIORITY = 'no_priority',
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

@Schema({ _id: true, timestamps: true })
export class Comment {
  _id: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  author: Types.ObjectId;

  @Prop({ required: true, trim: true })
  body: string;
}
export const CommentSchema = SchemaFactory.createForClass(Comment);

@Schema({ _id: true, timestamps: true })
export class Subtask {
  _id: Types.ObjectId;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ enum: TaskPriority, default: TaskPriority.NO_PRIORITY })
  priority: TaskPriority;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], default: [] })
  members: Types.ObjectId[];

  @Prop()
  dueDate?: Date;

  @Prop({ default: false })
  completed: boolean;
}
export const SubtaskSchema = SchemaFactory.createForClass(Subtask);

@Schema({ timestamps: true })
export class Task {
  _id: Types.ObjectId;

  @Prop({ required: true, trim: true, maxlength: 200 })
  title: string;

  @Prop({ trim: true, maxlength: 2000, default: '' })
  description: string;

  @Prop({ enum: TaskStatus, default: TaskStatus.TODO })
  status: TaskStatus;

  @Prop({ enum: TaskPriority, default: TaskPriority.NO_PRIORITY })
  priority: TaskPriority;

  @Prop({ type: [String], default: [] })
  labels: string[];

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], default: [] })
  members: Types.ObjectId[];

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  reporter: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Project', default: null })
  project: Types.ObjectId | null;

  @Prop()
  startDate?: Date;

  @Prop()
  dueDate?: Date;

  // Typed as Mongoose's DocumentArray (not a plain array) because tasks.service.ts
  // uses subdocument methods like .id() and .pull() on these — a plain Subtask[]/
  // Comment[] type wouldn't have those methods and would fail to compile.
  @Prop({ type: [SubtaskSchema], default: [] })
  subtasks: Types.DocumentArray<Subtask>;

  @Prop({ type: [CommentSchema], default: [] })
  comments: Types.DocumentArray<Comment>;

  // Freeform link/document references shown under "Resources" on the task detail screen.
  @Prop({ type: [String], default: [] })
  resources: string[];
}

export const TaskSchema = SchemaFactory.createForClass(Task);
