import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import { isValidUUIDv4, validateNewBook } from '../utils/validators.js';

const router = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '..', 'data', 'libros_1000.json');
let libros = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// 1) GET /api/libros
router.get('/', (req, res) => {
  try {
    res.status(200).json(libros);
  } catch {
    res.status(500).json({ error: 'Error al leer datos' });
  }
});

// 2) GET /api/libros/:id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  if (!isValidUUIDv4(id)) return res.status(400).json({ error: 'Id inválido' });

  const libro = libros.find(l => l.id === id);
  if (!libro) return res.status(404).json({ error: 'Libro no existe' });

  res.status(200).json(libro);
});

// 3) POST /api/libros
router.post('/', (req, res) => {
  const { ok, errors, title, author, year } = validateNewBook(req.body, libros);
  if (!ok) return res.status(400).json({ error: errors.join('; ') });

  const nuevo = { id: uuidv4(), title, author, ...(year !== undefined ? { year } : {}) };
  if (libros.some(l => l.title.toLowerCase() === title.toLowerCase() && l.year === year)) {
    return res.status(409).json({ error: 'Duplicado: título y año existentes' });
  }

  libros.push(nuevo);
  res.status(201).json(nuevo);
});

// 4) DELETE /api/libros/:id
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  if (!isValidUUIDv4(id)) return res.status(400).json({ error: 'Id inválido' });

  const idx = libros.findIndex(l => l.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Libro no existe' });

  const eliminado = libros.splice(idx, 1)[0];
  res.status(200).json({ message: 'Libro eliminado correctamente', eliminado });
});

export default router;
