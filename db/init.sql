-- Crear tabla tasks
CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices útiles
CREATE INDEX IF NOT EXISTS idx_tasks_completed ON tasks (completed);

-- Datos de ejemplo opcionales (comentados)
-- INSERT INTO tasks (title, description) VALUES ('Comprar leche', 'Ir al supermercado');
