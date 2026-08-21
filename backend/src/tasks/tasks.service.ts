import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { CreateSubtaskDto, UpdateSubtaskDto } from './dto/create-subtask.dto';
import { CreateCommentDto } from './dto/create-comment.dto';

const POPULATE_FIELDS = [
  { path: 'members', select: 'fullName username avatarUrl' },
  { path: 'reporter', select: 'fullName username avatarUrl' },
  { path: 'subtasks.members', select: 'fullName username avatarUrl' },
  { path: 'comments.author', select: 'fullName username avatarUrl' },
];

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async create(dto: CreateTaskDto, reporterId: string): Promise<TaskDocument> {
    const task = await this.taskModel.create({
      ...dto,
      reporter: new Types.ObjectId(reporterId),
      project: dto.project ? new Types.ObjectId(dto.project) : null,
    });
    return task.populate(POPULATE_FIELDS);
  }

  async findAll(filters: { project?: string; status?: string }): Promise<TaskDocument[]> {
    const query: Record<string, unknown> = {};
    if (filters.project) query.project = new Types.ObjectId(filters.project);
    if (filters.status) query.status = filters.status;

    return this.taskModel.find(query).sort({ createdAt: -1 }).populate(POPULATE_FIELDS);
  }

  async findOne(id: string): Promise<TaskDocument> {
    this.assertValidId(id);
    const task = await this.taskModel.findById(id).populate(POPULATE_FIELDS);
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async update(id: string, dto: UpdateTaskDto): Promise<TaskDocument> {
    this.assertValidId(id);
    const updates: Record<string, unknown> = { ...dto };
    if (dto.project) updates.project = new Types.ObjectId(dto.project);

    const task = await this.taskModel
      .findByIdAndUpdate(id, updates, { new: true })
      .populate(POPULATE_FIELDS);
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async remove(id: string): Promise<void> {
    this.assertValidId(id);
    const result = await this.taskModel.findByIdAndDelete(id);
    if (!result) throw new NotFoundException('Task not found');
  }

  async addSubtask(taskId: string, dto: CreateSubtaskDto): Promise<TaskDocument> {
    const task = await this.getRawTask(taskId);
    task.subtasks.push({
      ...dto,
      members: (dto.members ?? []).map((m) => new Types.ObjectId(m)),
    } as any);
    await task.save();
    return task.populate(POPULATE_FIELDS);
  }

  async updateSubtask(
    taskId: string,
    subtaskId: string,
    dto: UpdateSubtaskDto,
  ): Promise<TaskDocument> {
    const task = await this.getRawTask(taskId);
    const subtask = task.subtasks.id(subtaskId);
    if (!subtask) throw new NotFoundException('Subtask not found');

    Object.assign(subtask, {
      ...dto,
      members: dto.members ? dto.members.map((m) => new Types.ObjectId(m)) : subtask.members,
    });
    await task.save();
    return task.populate(POPULATE_FIELDS);
  }

  async removeSubtask(taskId: string, subtaskId: string): Promise<TaskDocument> {
    const task = await this.getRawTask(taskId);
    const subtask = task.subtasks.id(subtaskId);
    if (!subtask) throw new NotFoundException('Subtask not found');
    task.subtasks.pull(subtaskId);
    await task.save();
    return task.populate(POPULATE_FIELDS);
  }

  async addComment(
    taskId: string,
    dto: CreateCommentDto,
    authorId: string,
  ): Promise<TaskDocument> {
    const task = await this.getRawTask(taskId);
    task.comments.push({
      body: dto.body,
      author: new Types.ObjectId(authorId),
    } as any);
    await task.save();
    return task.populate(POPULATE_FIELDS);
  }

  private assertValidId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Task not found');
    }
  }

  private async getRawTask(id: string): Promise<TaskDocument> {
    this.assertValidId(id);
    const task = await this.taskModel.findById(id);
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }
}
