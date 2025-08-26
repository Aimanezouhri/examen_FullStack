// model/classroom.ts (zelfde stijl als teacher.ts)
import { Classroom as ClassroomPrisma } from '@prisma/client';

export class Classroom {
    readonly id?: number;
    readonly name: string;
    readonly createdAt?: Date;
    readonly updatedAt?: Date;

    constructor(c: { id?: number; name: string; createdAt?: Date; updatedAt?: Date }) {
        this.id = c.id;
        this.name = c.name;
        this.createdAt = c.createdAt;
        this.updatedAt = c.updatedAt;
    }

    static from(row: ClassroomPrisma): Classroom {
        return new Classroom({
            id: row.id,
            name: row.name,
            createdAt: (row as any).createdAt,
            updatedAt: (row as any).updatedAt,
        });
    }
}
