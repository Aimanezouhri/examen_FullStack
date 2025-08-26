// model/teacher.ts
import { User } from './user';
import { Teacher as TeacherPrisma, User as UserPrisma } from '@prisma/client';

export class Teacher {
    readonly id?: number;
    readonly user: User;
    readonly createdAt?: Date;
    readonly updatedAt?: Date;
    readonly learningPath: string;

    constructor(teacher: {
        id?: number;
        user: User;
        createdAt?: Date;
        updatedAt?: Date;
        learningPath: string;
    }) {
        this.id = teacher.id;
        this.user = teacher.user;
        this.createdAt = teacher.createdAt;
        this.updatedAt = teacher.updatedAt;
        this.learningPath = teacher.learningPath;
    }

    /** Prisma -> Domain */
    static from(row: TeacherPrisma & { user: UserPrisma }): Teacher {
        return new Teacher({
            id: row.id,
            user: User.from(row.user), // <-- gebruikt jullie bestaande User mapper
            createdAt: (row as any).createdAt, // optioneel in schema: laat staan als je kolommen hebt
            updatedAt: (row as any).updatedAt, // idem
            learningPath: row.learningPath ?? '',
        });
    }
}
