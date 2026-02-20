import { db } from "../config/db";

export async function createUser(name: string, email: string, password: string, role: string = 'user') {
  const { rows: [user] } = await db.query(
    'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
    [name, email, password, role]
  );
  return user;
}

export async function findByEmail(email: string) {
  const { rows: [user] } = await db.query(
    'SELECT id, name, email, role FROM users WHERE email = $1',
    [email]
  );
  return user;
}
