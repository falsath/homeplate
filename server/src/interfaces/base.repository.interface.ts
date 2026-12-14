import { Document, QueryFilter, UpdateQuery } from 'mongoose';

export interface IBaseRepository<T extends Document> {
  create(data: Partial<T>): Promise<T>;
  findById(id: string): Promise<T | null>;
  findOne(filter: QueryFilter<T>): Promise<T | null>;
  findAll(filter?: QueryFilter<T>): Promise<T[]>;
  update(id: string, updateData: UpdateQuery<T>): Promise<T | null>;
  delete(id: string): Promise<T | null>;
}