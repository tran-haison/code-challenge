import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDatabase } from './config/database';
import todoRoutes from './routes/todoRoutes';
import { notFoundHandler, errorHandler } from './middleware/errorHandler';

const app = express();
const PORT = 3000;

// Connect to MongoDB
connectDatabase();

// Middlewares
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Todo routes
app.use('/api/todos', todoRoutes);

// Root
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Todo API is running',
    endpoints: {
      todos: {
        create: 'POST /api/todos',
        list: 'GET /api/todos',
        getById: 'GET /api/todos/:id',
        update: 'PUT /api/todos/:id',
        delete: 'DELETE /api/todos/:id'
      }
    }
  });
});

// Error handling middlewares
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
