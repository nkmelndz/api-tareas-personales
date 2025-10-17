import { Router } from 'express';
import tasksService from '../services/tasksService.js';

const router = Router();

// GET /tasks - list all tasks
router.get('/', async (req, res, next) => {
  try {
    const data = await tasksService.listTasks();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// POST /tasks - create task
router.post('/', async (req, res, next) => {
  try {
    const { title, description, completed } = req.body || {};
    const task = await tasksService.createTask({ title, description, completed });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// PUT /tasks/:id - update task
router.put('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'id inválido' });
  try {
    const updated = await tasksService.updateTask(id, req.body || {});
    if (!updated) return res.status(404).json({ error: 'Tarea no encontrada' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /tasks/:id - delete task
router.delete('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'id inválido' });
  try {
    const ok = await tasksService.deleteTask(id);
    if (!ok) return res.status(404).json({ error: 'Tarea no encontrada' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
