// service/ClassroomService.ts
import { Classroom } from '../model/classroom';
import { ClassroomRepository } from '../repository/classroom.db';

export class ClassroomService {
    constructor(private repo = new ClassroomRepository()) {}

    async create(payload: { name: string }): Promise<Classroom> {
        const name = payload?.name?.trim();
        if (!name) {
            // laat de globale error handler dit mappen (bv. 400 Bad Request)
            throw new Error('NAME_REQUIRED');
        }

        const existing = await this.repo.findByName(name);
        if (existing) {
            throw new Error('DUPLICATE_CLASSROOM');
        }

        // 2(g) komt hier straks: check duplicaat met this.repo.findByName(name)
        return this.repo.create(name);
    }
}
