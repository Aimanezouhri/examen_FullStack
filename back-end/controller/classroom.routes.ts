import { Router } from 'express';
import { ClassroomService } from '../service/classrroom.service';

const router = Router();
const service = new ClassroomService();

router.post('/', async (req, res, next) => {
    try {
        const created = await service.create({ name: req.body?.name });

        return res.status(201).json({
            id: created.id,
            name: created.name,
        });
    } catch (err) {
        return next(err);
    }
});

export default router;
