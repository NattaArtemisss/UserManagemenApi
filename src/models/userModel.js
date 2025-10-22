import pool from '../config/db.js';
import bcrypt from 'bcryptjs';


// 🔹 Membuat user baru
export const createUser = async (username, email, password) => {
  const hashed = await bcrypt.hash(password, 10);
  const query = `
    INSERT INTO users (username, email, password)
    VALUES ($1, $2, $3)
    RETURNING id, username, email, role, avatar_url;
  `;
  const { rows } = await pool.query(query, [username, email, hashed]);
  return rows[0];
};

// 🔹 Mendapatkan user berdasarkan email
export const getUserByEmail = async (email) => {
  const query = 'SELECT * FROM users WHERE email = $1';
  const { rows } = await pool.query(query, [email]);
  return rows[0];
};

// 🔹 Mendapatkan user berdasarkan ID
export const getUserById = async (id) => {
  const query = 'SELECT id, username, email, role, avatar_url FROM users WHERE id = $1';
  const { rows } = await pool.query(query, [id]);
  return rows[0];
};

// 🔹 Mengambil semua user (untuk admin)
export const getAllUsers = async () => {
  const query = 'SELECT id, username, email, role, avatar_url FROM users ORDER BY id ASC';
  const { rows } = await pool.query(query);
  return rows;
};

// 🔹 Memperbarui data user (username/email)
export const updateUser = async (id, username, email) => {
  const query = `
    UPDATE users
    SET username = $1, email = $2, updated_at = NOW()
    WHERE id = $3
    RETURNING id, username, email, role, avatar_url, updated_at;
  `;
  const { rows } = await pool.query(query, [username, email, id]);
  return rows[0];
};

// 🔹 Menghapus user
export const deleteUser = async (id) => {
  const query = 'DELETE FROM users WHERE id = $1 RETURNING id';
  const { rows } = await pool.query(query, [id]);
  return rows[0];
};

// 🔹 Memperbarui avatar user
export const updateAvatar = async (id, avatarUrl) => {
  const query = `
    UPDATE users
    SET avatar_url = $1, updated_at = NOW()
    WHERE id = $2
    RETURNING id, username, email, avatar_url;
  `;
  const { rows } = await pool.query(query, [avatarUrl, id]);
  return rows[0];
};
