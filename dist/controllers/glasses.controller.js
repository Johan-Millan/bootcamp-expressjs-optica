import { glassesService } from '../services/glasses.service.js';
import { createGlassesSchema, updateGlassesSchema, } from '../schemas/glasses.schema.js';
export const glassesController = {
    async getAll(_req, res, next) {
        try {
            const glasses = await glassesService.getAll(1, 10);
            res.json(glasses);
        }
        catch (err) {
            next(err);
        }
    },
    async getById(req, res, next) {
        try {
            const glasses = await glassesService.getById(req.params.id);
            res.json(glasses);
        }
        catch (err) {
            next(err);
        }
    },
    async create(req, res, next) {
        try {
            const data = createGlassesSchema.parse(req.body);
            const glasses = await glassesService.create(data);
            res.status(201).json(glasses);
        }
        catch (err) {
            next(err);
        }
    },
    async update(req, res, next) {
        try {
            const data = updateGlassesSchema.parse(req.body);
            const glasses = await glassesService.update(req.params.id, data);
            res.json(glasses);
        }
        catch (err) {
            next(err);
        }
    },
    async delete(req, res, next) {
        try {
            await glassesService.delete(req.params.id);
            res.status(204).send();
        }
        catch (err) {
            next(err);
        }
    },
};
//# sourceMappingURL=glasses.controller.js.map