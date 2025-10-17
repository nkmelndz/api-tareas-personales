import request from 'supertest';
import app from '../src/app.js';
import tasksService from '../src/services/tasksService.js';

describe('API /tasks', () => {
  beforeEach(() => {
    tasksService.resetStore();
  });

  test('GET /tasks debe devolver [] inicialmente', async () => {
    const res = await request(app).get('/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('POST /tasks crea una nueva tarea', async () => {
    const payload = { title: 'Comprar leche', description: 'Ir al super' };
    const res = await request(app).post('/tasks').send(payload);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      id: expect.any(Number),
      title: 'Comprar leche',
      description: 'Ir al super',
      completed: false,
      createdAt: expect.any(String),
    });
  });

  test('PUT /tasks/:id actualiza una tarea existente', async () => {
    const created = await request(app)
      .post('/tasks')
      .send({ title: 'Tarea', description: 'desc' });
    const id = created.body.id;
    const res = await request(app)
      .put(`/tasks/${id}`)
      .send({ completed: true, title: 'Tarea nueva' });
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
    expect(res.body.title).toBe('Tarea nueva');
  });

  test('DELETE /tasks/:id elimina una tarea existente', async () => {
    const created = await request(app)
      .post('/tasks')
      .send({ title: 'Borrar', description: '' });
    const id = created.body.id;
    const res = await request(app).delete(`/tasks/${id}`);
    expect(res.status).toBe(204);
    const list = await request(app).get('/tasks');
    expect(list.body).toHaveLength(0);
  });

  test('Errores de validación', async () => {
    const bad = await request(app).post('/tasks').send({ title: '' });
    expect(bad.status).toBe(400);

    const notFound = await request(app).put('/tasks/999').send({ title: 'x' });
    expect(notFound.status).toBe(404);

    const badId = await request(app).delete('/tasks/abc');
    expect(badId.status).toBe(400);
  });
});
