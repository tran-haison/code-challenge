import { Router } from 'express';
import { TodoController } from '../controllers/todoController';

const router = Router();
const todoController = new TodoController();

// POST /api/todos - Create a todo
router.post('/', todoController.createTodo);

// GET /api/todos - Get todos with filters
router.get('/', todoController.getTodos);

// GET /api/todos/:id - Get a todo by id
router.get('/:id', todoController.getTodoById);

// PUT /api/todos/:id - Update a todo
router.put('/:id', todoController.updateTodo);

// DELETE /api/todos/:id - Delete a todo
router.delete('/:id', todoController.deleteTodo);

export default router;
