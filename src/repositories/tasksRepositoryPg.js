import { getPool } from '../db/pool.js';

function mapRow(r) {
  const createdAt = typeof r.created_at === 'string'
    ? r.created_at
    : r.created_at?.toISOString();
  return {
    id: r.id,
    title: r.title,
    description: r.description,
    completed: r.completed,
    createdAt,
  };
}

export async function listTasksPg() {
  const pool = getPool();
  const { rows } = await pool.query('SELECT id, title, description, completed, created_at FROM tasks ORDER BY id ASC');
  return rows.map(mapRow);
}

export async function createTaskPg({ title, description = '', completed = false }) {
  const pool = getPool();
  const { rows } = await pool.query(
    `INSERT INTO tasks (title, description, completed)
     VALUES ($1, $2, $3)
     RETURNING id, title, description, completed, created_at`,
    [title, description, completed]
  );
  return mapRow(rows[0]);
}

export async function updateTaskPg(id, payload) {
  const pool = getPool();
  // Construcción dinámica del UPDATE
  const fields = [];
  const values = [];
  let idx = 1;
  if (payload.title !== undefined) {
    fields.push(`title = $${idx++}`);
    values.push(payload.title);
  }
  if (payload.description !== undefined) {
    fields.push(`description = $${idx++}`);
    values.push(payload.description);
  }
  if (payload.completed !== undefined) {
    fields.push(`completed = $${idx++}`);
    values.push(Boolean(payload.completed));
  }
  if (fields.length === 0) {
    const { rows } = await pool.query('SELECT id, title, description, completed, created_at FROM tasks WHERE id = $1', [id]);
    return rows[0] ? mapRow(rows[0]) : null;
  }
  values.push(id);
  const { rows } = await pool.query(
    `UPDATE tasks SET ${fields.join(', ')} WHERE id = $${idx}
     RETURNING id, title, description, completed, created_at`,
    values
  );
  return rows[0] ? mapRow(rows[0]) : null;
}

export async function deleteTaskPg(id) {
  const pool = getPool();
  const { rowCount } = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
  return rowCount > 0;
}

export async function getTaskPg(id) {
  const pool = getPool();
  const { rows } = await pool.query('SELECT id, title, description, completed, created_at FROM tasks WHERE id = $1', [id]);
  return rows[0] ? mapRow(rows[0]) : null;
}
