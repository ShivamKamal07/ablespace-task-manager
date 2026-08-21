import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Project, ProjectDocument } from './schemas/project.schema';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

const POPULATE_FIELDS = [{ path: 'lead', select: 'fullName username avatarUrl' }];

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name) private projectModel: Model<ProjectDocument>,
  ) {}

  async create(dto: CreateProjectDto, leadId: string): Promise<ProjectDocument> {
    const project = await this.projectModel.create({
      ...dto,
      lead: new Types.ObjectId(leadId),
    });
    return project.populate(POPULATE_FIELDS);
  }

  async findAll(): Promise<ProjectDocument[]> {
    return this.projectModel.find().sort({ createdAt: -1 }).populate(POPULATE_FIELDS);
  }

  async findOne(id: string): Promise<ProjectDocument> {
    this.assertValidId(id);
    const project = await this.projectModel.findById(id).populate(POPULATE_FIELDS);
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async update(id: string, dto: UpdateProjectDto): Promise<ProjectDocument> {
    this.assertValidId(id);
    const project = await this.projectModel
      .findByIdAndUpdate(id, dto, { new: true })
      .populate(POPULATE_FIELDS);
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async remove(id: string): Promise<void> {
    this.assertValidId(id);
    const result = await this.projectModel.findByIdAndDelete(id);
    if (!result) throw new NotFoundException('Project not found');
  }

  private assertValidId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Project not found');
    }
  }
}
