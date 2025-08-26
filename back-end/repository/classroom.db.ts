// repository/ClassroomRepository.ts
import database from '../util/database';
import { Classroom } from '../model/classroom';

export class ClassroomRepository {
    async create(name: string): Promise<Classroom> {
        const row = await database.classroom.create({ data: { name } });
        return Classroom.from(row);
    }

    // Voor 2(g): duplicaat-check
    async findByName(name: string): Promise<Classroom | null> {
        const row = await database.classroom.findUnique({ where: { name } });
        return row ? Classroom.from(row) : null;
    }
}
