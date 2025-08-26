const createClassroom = (payload: { name: string }) => {
  let token: string | null = null;

  const raw = sessionStorage.getItem("loggedInUser");
  if (raw) {
    try {
      const obj = JSON.parse(raw);
      token =
        obj.token ??
        obj.jwt ??
        obj.accessToken ??
        obj.idToken ??
        obj.user?.token ??
        null;
    } catch {}
  }
  if (!token) token = localStorage.getItem("token");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token)
    headers.Authorization = token.startsWith("Bearer ")
      ? token
      : `Bearer ${token}`;

  return fetch(process.env.NEXT_PUBLIC_API_URL + "/classrooms", {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
};

export default { createClassroom };
