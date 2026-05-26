// Hardcoded credentials — only Patty and Coye can login
// No registration or external signups allowed

export const USERS = [
  {
    id: "patty",
    name: "Patty",
    email: "patty@theranovex.com",
    password: "TheraNovex@Patty2026!",
    avatar: "👩‍💼",
  },
  {
    id: "coye",
    name: "Coye",
    email: "coye@theranovex.com",
    password: "TheraNovex@Coye2026!",
    avatar: "👨‍💼",
  },
];

export const SESSION_COOKIE = "mc_session";

export function validateCredentials(email: string, password: string) {
  return USERS.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
  ) || null;
}

export function createSessionToken(userId: string): string {
  // Simple base64 token — sufficient for a private internal tool
  const payload = { userId, ts: Date.now() };
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

export function parseSessionToken(token: string): { userId: string; ts: number } | null {
  try {
    const payload = JSON.parse(Buffer.from(token, "base64").toString("utf8"));
    if (!payload.userId || !payload.ts) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getUserFromToken(token: string) {
  const payload = parseSessionToken(token);
  if (!payload) return null;
  return USERS.find((u) => u.id === payload.userId) || null;
}
