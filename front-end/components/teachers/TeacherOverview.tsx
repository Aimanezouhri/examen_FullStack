import { Teacher, User } from "@types";
import { useEffect, useState } from "react";
import TeacherService from "@services/TeacherService";

type Props = { teachers: Teacher[] };

const LP_OPTIONS = ["Software development", "Infrastructure"];

const TeacherOverview: React.FC<Props> = ({ teachers }: Props) => {
  const [loggedInUser, setLoggedInUser] = useState<User | null>(null);
  const [rows, setRows] = useState<Teacher[]>(teachers);

  useEffect(() => {
    // project gebruikt sessionStorage voor de ingelogde user
    const json = sessionStorage.getItem("loggedInUser");
    if (json) setLoggedInUser(JSON.parse(json));
  }, []);

  const isAdmin = loggedInUser?.role === "admin";
  const fullName = (u: Teacher["user"]) =>
    u.firstName && u.lastName ? `${u.firstName} ${u.lastName}` : u.username;

  const handleChange = async (teacherId: number, learningPath: string) => {
    // optimistisch updaten
    setRows((prev) =>
      prev.map((t) => (t.id === teacherId ? { ...t, learningPath } : t))
    );

    try {
      const token =
        (typeof window !== "undefined" &&
          (localStorage.getItem("token") || sessionStorage.getItem("token"))) ||
        undefined;
      await TeacherService.updateLearningPath(teacherId, learningPath, token);
      // eventueel: geen extra fetch nodig; staat al juist door optimistische update
    } catch {
      alert("Failed to update learning path");
      // rollback (optioneel): opnieuw naar originele teachers prop
      setRows(teachers);
    }
  };

  return (
    <section className="mt-5 w-full">
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Learning path</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.id}>
              <td>{fullName(t.user)}</td>
              <td>
                {!isAdmin && (t.learningPath || "-")}
                {isAdmin && (
                  <select
                    value={t.learningPath || ""}
                    onChange={(e) => handleChange(t.id, e.target.value)}
                  >
                    <option value="" disabled>
                      Choose…
                    </option>
                    {LP_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default TeacherOverview;
