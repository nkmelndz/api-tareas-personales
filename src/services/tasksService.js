import { getPool } from '../db/pool.js';
import {
  listTasksPg,
  createTaskPg,
  updateTaskPg,
  deleteTaskPg,
  getTaskPg,
} from '../repositories/tasksRepositoryPg.js';

let tasks = [];
let lastId = 0;

async function listTasks() {
  const pool = getPool();
  if (pool) {
    return await listTasksPg();
  }
  return tasks;
}

async function createTask({ title, description = '', completed = false }) {
  if (!title || typeof title !== 'string') {
    const err = new Error('title es requerido y debe ser string');
    err.status = 400;
    throw err;
  }
  const pool = getPool();
  if (pool) {
    return await createTaskPg({
      title: title.trim(),
      description: typeof description === 'string' ? description.trim() : '',
      completed: Boolean(completed),
    });
  }
  const now = new Date().toISOString();
  const task = {
    id: ++lastId,
    title: title.trim(),
    description: typeof description === 'string' ? description.trim() : '',
    completed: Boolean(completed),
    createdAt: now,
  };
  tasks.push(task);
  return task;
}

async function updateTask(id, payload) {
  const idx = tasks.findIndex((t) => t.id === id);
  const pool = getPool();
  if (pool) {
    // Validaciones similares a memoria
    if (payload.title !== undefined) {
      if (typeof payload.title !== 'string' || payload.title.trim() === '') {
        const err = new Error('title debe ser un string no vacío');
        err.status = 400;
        throw err;
      }
    }
    if (payload.description !== undefined && typeof payload.description !== 'string') {
      const err = new Error('description debe ser string');
      err.status = 400;
      throw err;
    }
    const updated = await updateTaskPg(id, {
      ...payload,
      title: payload.title?.trim(),
      description: typeof payload.description === 'string' ? payload.description.trim() : payload.description,
    });
    return updated; // null si no existe
  }
  if (idx === -1) return null;
  const current = tasks[idx];
  const updated = { ...current };
  if (payload.title !== undefined) {
    if (typeof payload.title !== 'string' || payload.title.trim() === '') {
      const err = new Error('title debe ser un string no vacío');
      err.status = 400;
      throw err;
    }
    updated.title = payload.title.trim();
  }
  if (payload.description !== undefined) {
    if (typeof payload.description !== 'string') {
      const err = new Error('description debe ser string');
      err.status = 400;
      throw err;
    }
    updated.description = payload.description.trim();
  }
  if (payload.completed !== undefined) {
    updated.completed = Boolean(payload.completed);
  }
  tasks[idx] = updated;
  return updated;
}

async function deleteTask(id) {
  const pool = getPool();
  if (pool) {
    return await deleteTaskPg(id);
  }
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return false;
  tasks.splice(idx, 1);
  return true;
}

async function getTask(id) {
  const pool = getPool();
  if (pool) {
    return await getTaskPg(id);
  }
  return tasks.find((t) => t.id === id) || null;
}

function resetStore() {
  tasks = [];
  lastId = 0;
}

export default {
  listTasks,
  createTask,
  updateTask,
  deleteTask,
  getTask,
  resetStore,
};
