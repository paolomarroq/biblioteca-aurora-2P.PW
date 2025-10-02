import express from 'express';
import librosRouter from './routes/libros.js';
import { logger } from './middlewares/logger.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.use('/api/libros', librosRouter);

// Rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Middleware global de errores
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Biblioteca Aurora API corriendo....`);
});

