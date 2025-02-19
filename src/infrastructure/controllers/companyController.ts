import { Request, Response, NextFunction } from 'express';
import { CompanyService } from '../services/companyService';

const companyService = new CompanyService();

export class CompanyController {
  async createCompany(req: Request, res: Response, next: NextFunction) {
    try {
      const company = await companyService.createCompany(req.body);
      res.status(201).json({
        success: true,
        message: 'Company created successfully',
        data: company,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllCompanies(req: Request, res: Response, next: NextFunction) {
    try {
      const companies = await companyService.getAllCompanies();
      res.status(200).json({
        success: true,
        message: 'Companies retrieved successfully',
        data: companies,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCompanyById(req: Request, res: Response, next: NextFunction) {
    try {
      const company = await companyService.getCompanyById(req.params.id);
      if (!company) {
        return res.status(404).json({
          success: false,
          message: 'Company not found',
        });
      }
      res.status(200).json({
        success: true,
        message: 'Company retrieved successfully',
        data: company,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateCompany(req: Request, res: Response, next: NextFunction) {
    try {
      const updatedCompany = await companyService.updateCompany(req.params.id, req.body);
      if (!updatedCompany) {
        return res.status(404).json({
          success: false,
          message: 'Company not found',
        });
      }
      res.status(200).json({
        success: true,
        message: 'Company updated successfully',
        data: updatedCompany,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteCompany(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await companyService.deleteCompany(req.params.id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Company not found',
        });
      }
      res.status(200).json({
        success: true,
        message: 'Company deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}
