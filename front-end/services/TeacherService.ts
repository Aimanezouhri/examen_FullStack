const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

const getAllTeachers = async () => {
  const res = await fetch(`${API}/teachers`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch teachers");
  }
  return res.json();
};

const updateLearningPath = async (
  teacherId: number,
  learningPath: string,
  token?: string
) => {
  const res = await fetch(
    `${API}/teachers/${teacherId}/learningpath?learningPath=${encodeURIComponent(
      learningPath
    )}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    }
  );
  if (!res.ok) throw new Error("Failed to update learning path");
  return res.json();
};

const TeacherService = {
  getAllTeachers,
  updateLearningPath,
};

export default TeacherService;
