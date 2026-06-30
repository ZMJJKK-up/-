import cors from 'cors';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { normalizeDbError, pool, query } from './db.js';

const app = express();
const port = Number(process.env.PORT || 3001);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

const statuses = {
  projects: ['planning', 'designing', 'producing', 'installing', 'completed'],
  inquiries: ['new', 'contacted', 'quoted', 'closed']
};

function asyncRoute(handler) {
  return async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      next(error);
    }
  };
}

function requireFields(body, fields) {
  const missing = fields.filter((field) => body[field] === undefined || body[field] === '');
  if (missing.length) {
    const error = new Error(`Missing required fields: ${missing.join(', ')}`);
    error.status = 400;
    throw error;
  }
}

app.get('/api/health', asyncRoute(async (_req, res) => {
  await query('SELECT 1 AS ok');
  res.json({ ok: true, database: 'connected' });
}));

app.get('/api/dashboard', asyncRoute(async (_req, res) => {
  const [projectStats, inquiryStats, productStats, recentProjects] = await Promise.all([
    query('SELECT status, COUNT(*) AS count FROM projects GROUP BY status'),
    query('SELECT status, COUNT(*) AS count FROM inquiries GROUP BY status'),
    query('SELECT COUNT(*) AS count, SUM(featured = 1) AS featured FROM products'),
    query('SELECT id, title, client_name, status, due_date FROM projects ORDER BY updated_at DESC LIMIT 5')
  ]);

  res.json({
    projectStats,
    inquiryStats,
    productStats: productStats[0],
    recentProjects
  });
}));

app.get('/api/products', asyncRoute(async (_req, res) => {
  const products = await query('SELECT * FROM products ORDER BY featured DESC, created_at DESC');
  res.json(products);
}));

app.post('/api/products', asyncRoute(async (req, res) => {
  requireFields(req.body, ['name', 'category', 'material', 'price', 'image_url']);
  const result = await query(
    `INSERT INTO products (name, category, material, price, image_url, description, featured)
     VALUES (:name, :category, :material, :price, :image_url, :description, :featured)`,
    {
      ...req.body,
      description: req.body.description || '',
      featured: Boolean(req.body.featured)
    }
  );
  const created = await query('SELECT * FROM products WHERE id = :id', { id: result.insertId });
  res.status(201).json(created[0]);
}));

app.put('/api/products/:id', asyncRoute(async (req, res) => {
  requireFields(req.body, ['name', 'category', 'material', 'price', 'image_url']);
  await query(
    `UPDATE products
     SET name = :name, category = :category, material = :material, price = :price,
         image_url = :image_url, description = :description, featured = :featured
     WHERE id = :id`,
    {
      ...req.body,
      id: req.params.id,
      description: req.body.description || '',
      featured: Boolean(req.body.featured)
    }
  );
  const updated = await query('SELECT * FROM products WHERE id = :id', { id: req.params.id });
  res.json(updated[0]);
}));

app.delete('/api/products/:id', asyncRoute(async (req, res) => {
  await query('DELETE FROM products WHERE id = :id', { id: req.params.id });
  res.status(204).end();
}));

app.get('/api/projects', asyncRoute(async (_req, res) => {
  const projects = await query('SELECT * FROM projects ORDER BY due_date IS NULL, due_date ASC, updated_at DESC');
  res.json(projects);
}));

app.post('/api/projects', asyncRoute(async (req, res) => {
  requireFields(req.body, ['title', 'client_name', 'project_type', 'location']);
  const result = await query(
    `INSERT INTO projects (title, client_name, project_type, location, budget, status, due_date, notes)
     VALUES (:title, :client_name, :project_type, :location, :budget, :status, :due_date, :notes)`,
    {
      ...req.body,
      budget: req.body.budget || 0,
      status: statuses.projects.includes(req.body.status) ? req.body.status : 'planning',
      due_date: req.body.due_date || null,
      notes: req.body.notes || ''
    }
  );
  const created = await query('SELECT * FROM projects WHERE id = :id', { id: result.insertId });
  res.status(201).json(created[0]);
}));

app.put('/api/projects/:id', asyncRoute(async (req, res) => {
  requireFields(req.body, ['title', 'client_name', 'project_type', 'location']);
  await query(
    `UPDATE projects
     SET title = :title, client_name = :client_name, project_type = :project_type,
         location = :location, budget = :budget, status = :status, due_date = :due_date, notes = :notes
     WHERE id = :id`,
    {
      ...req.body,
      id: req.params.id,
      budget: req.body.budget || 0,
      status: statuses.projects.includes(req.body.status) ? req.body.status : 'planning',
      due_date: req.body.due_date || null,
      notes: req.body.notes || ''
    }
  );
  const updated = await query('SELECT * FROM projects WHERE id = :id', { id: req.params.id });
  res.json(updated[0]);
}));

app.delete('/api/projects/:id', asyncRoute(async (req, res) => {
  await query('DELETE FROM projects WHERE id = :id', { id: req.params.id });
  res.status(204).end();
}));

app.get('/api/inquiries', asyncRoute(async (_req, res) => {
  const inquiries = await query('SELECT * FROM inquiries ORDER BY created_at DESC');
  res.json(inquiries);
}));

app.post('/api/inquiries', asyncRoute(async (req, res) => {
  requireFields(req.body, ['customer_name', 'phone', 'interest']);
  const result = await query(
    `INSERT INTO inquiries (customer_name, phone, email, interest, message, status)
     VALUES (:customer_name, :phone, :email, :interest, :message, :status)`,
    {
      ...req.body,
      email: req.body.email || '',
      message: req.body.message || '',
      status: statuses.inquiries.includes(req.body.status) ? req.body.status : 'new'
    }
  );
  const created = await query('SELECT * FROM inquiries WHERE id = :id', { id: result.insertId });
  res.status(201).json(created[0]);
}));

app.put('/api/inquiries/:id', asyncRoute(async (req, res) => {
  const status = statuses.inquiries.includes(req.body.status) ? req.body.status : 'contacted';
  await query('UPDATE inquiries SET status = :status WHERE id = :id', { id: req.params.id, status });
  const updated = await query('SELECT * FROM inquiries WHERE id = :id', { id: req.params.id });
  res.json(updated[0]);
}));

app.delete('/api/inquiries/:id', asyncRoute(async (req, res) => {
  await query('DELETE FROM inquiries WHERE id = :id', { id: req.params.id });
  res.status(204).end();
}));

if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '..', 'dist');
  app.use(express.static(distPath));
  app.get('*', (_req, res) => res.sendFile(path.join(distPath, 'index.html')));
}

app.use((error, _req, res, _next) => {
  if (error.status) {
    res.status(error.status).json({ message: error.message });
    return;
  }
  res.status(500).json(normalizeDbError(error));
});

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});

process.on('SIGINT', async () => {
  await pool.end();
  process.exit(0);
});
