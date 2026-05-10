// Simple in-memory data store

export const users: {
  id: number;
  name: string;
  phone: string;
  password: string;
  role: "rider" | "driver" | "admin";
}[] = [
  { id: 1, name: "مدير النظام", phone: "01000000000", password: "admin123", role: "admin" },
  { id: 2, name: "أحمد محمد", phone: "01100000001", password: "123456", role: "rider" },
  { id: 3, name: "سارة أحمد", phone: "01100000002", password: "123456", role: "rider" },
  { id: 4, name: "حسام إبراهيم", phone: "01500000001", password: "123456", role: "driver" },
  { id: 5, name: "يوسف عبدالله", phone: "01500000002", password: "123456", role: "driver" },
];

let nextId = 10;

export function findUserByPhone(phone: string) {
  return users.find(u => u.phone === phone);
}

export function createUser(data: { name: string; phone: string; password: string; role: "rider" | "driver" }) {
  const user = { id: nextId++, ...data };
  users.push(user);
  return user;
}
