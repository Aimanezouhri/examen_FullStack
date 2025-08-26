// repository/teacherRepository.ts
import database from '../util/database';
import { Teacher } from '../model/teacher';
import { User } from '../model/user';

const getAllTeachers = async (): Promise<Teacher[]> => {
    try {
        const rows = await database.teacher.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        password: true,
                        role: true,
                    },
                },
            },
            orderBy: { user: { firstName: 'asc' } },
        });
        return rows.map(Teacher.from);
    } catch {
        throw new Error('Database error. See server log for details.');
    }
};

const updateLearningPath = async (teacherId: number, learningPath: string): Promise<Teacher> => {
    try {
        const row = await database.teacher.update({
            where: { id: teacherId },
            data: { learningPath },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        password: true,
                        role: true,
                    },
                },
            },
        });
        return Teacher.from(row);
    } catch {
        throw new Error('Database error. See server log for details.');
    }
};

export default { getAllTeachers, updateLearningPath };
