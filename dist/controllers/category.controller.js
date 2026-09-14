import { categoryService } from '../services/category.service.js';
import { createCategorySchema, updateCategorySchema, } from '../schemas/category.schema.js';
export const categoryController = {
    async getAll(_req, res, next) {
        try {
            const categories = await categoryService.getAll();
            res.json(categories);
        }
        catch (err) {
            next(err);
        }
    },
    async getById(req, res, next) {
        try {
            const category = await categoryService.getById(req.params.id);
            res.json(category);
        }
        catch (err) {
            next(err);
        }
    },
    async create(req, res, next) {
        try {
            const data = createCategorySchema.parse(req.body);
            const category = await categoryService.create(data);
            res.status(201).json(category);
        }
        catch (err) {
            next(err);
        }
    },
    async update(req, res, next) {
        try {
            const data = updateCategorySchema.parse(req.body);
            const category = await categoryService.update(req.params.id, data);
            res.json(category);
        }
        catch (err) {
            next(err);
        }
    },
    async delete(req, res, next) {
        try {
            await categoryService.delete(req.params.id);
            res.status(204).send();
        }
        catch (err) {
            next(err);
        }
    },
};
//# sourceMappingURL=category.controller.js.map