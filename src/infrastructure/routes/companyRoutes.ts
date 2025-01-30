import { Router } from 'express';
import { MongoCompanyRepository } from '../repositories/MongoCompanyRepository';
import { CreateCompanyUseCase } from '../../application/use-cases/company/CreateCompanyUseCase';
import { validateCompany } from '../middleware/validation';

const router = Router();
const companyRepository = new MongoCompanyRepository();
const createCompanyUseCase = new CreateCompanyUseCase(companyRepository);

router.post('/', validateCompany, async (req, res, next) => {
  try {
    const company = await createCompanyUseCase.execute(req.body);
    res.status(201).json(company);
  } catch (error) {
    next(error);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const companies = await companyRepository.findAll();
    res.json(companies);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const company = await companyRepository.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.json(company);
  } catch (error) {
    next(error);
  }
});

export { router as companyRoutes };