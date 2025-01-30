import { Company } from '../../domain/entities/Company';
import { ICompanyRepository } from '../../domain/repositories/ICompanyRepository';
import { CompanyModel } from '../database/models/CompanyModel';

export class MongoCompanyRepository implements ICompanyRepository {
  async findAll(): Promise<Company[]> {
    return CompanyModel.find().sort({ createdAt: -1 });
  }

  async findById(id: string): Promise<Company | null> {
    return CompanyModel.findById(id);
  }

  async findByName(name: string): Promise<Company | null> {
    return CompanyModel.findOne({ name: new RegExp(name, 'i') });
  }

  async create(company: Company): Promise<Company> {
    return CompanyModel.create(company);
  }

  async update(id: string, company: Partial<Company>): Promise<Company | null> {
    return CompanyModel.findByIdAndUpdate(id, company, { new: true });
  }

  async delete(id: string): Promise<boolean> {
    const result = await CompanyModel.findByIdAndDelete(id);
    return !!result;
  }
}