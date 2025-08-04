import { Request, Response } from 'express';
import { Todo } from '../models/Todo';

export class TodoController {
  // Create a todo
  public async createTodo(req: Request, res: Response): Promise<void> {
    try {
      const { title, description, completed } = req.body;

      if (!title || title.trim().length === 0) {
        res.status(400).json({ 
          success: false, 
          message: 'Title is required' 
        });
        return;
      }

      const todo = new Todo({
        title: title.trim(),
        description: description?.trim(),
        completed: completed === true
      });
      const savedTodo = await todo.save();

      res.status(201).json({
        success: true,
        data: savedTodo,
        message: 'Todo created successfully'
      });
    } catch (e) {
      console.error('Error creating todo:', e);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get todos with filters
  public async getTodos(req: Request, res: Response): Promise<void> {
    try {
      const { 
        completed, 
        search, 
        page = 1, 
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'desc'
      } = req.query;

      // Filter object
      const filter: any = {};
      
      // Filter by completion status
      if (completed !== undefined) {
        filter.completed = completed === 'true';
      }

      // Search by title or description
      if (search && typeof search === 'string') {
        filter.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }

      // Pagination
      const pageNum = parseInt(page as string);
      const limitNum = parseInt(limit as string);
      const skip = (pageNum - 1) * limitNum;

      // Sorting
      const sort: any = {};
      sort[sortBy as string] = sortOrder === 'desc' ? -1 : 1;

      // Query
      const todos = await Todo.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limitNum);

      res.status(200).json({
        success: true,
        data: todos,
        message: 'Get todos successfully'
      });
    } catch (e) {
      console.error('Error fetching todos:', e);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get a todo by id
  public async getTodoById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const todo = await Todo.findById(id);

      if (!todo) {
        res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: todo,
        message: 'Get todo successfully'
      });
    } catch (e) {
      console.error('Error fetching todo:', e);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Update a todo
  public async updateTodo(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { title, description, completed } = req.body;

      const todo = await Todo.findById(id);

      if (!todo) {
        res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
        return;
      }

      if (title !== undefined && title.trim().length > 0) {
        todo.title = title.trim();
      }

      if (description !== undefined && description.trim().length > 0) {
        todo.description = description.trim();
      }

      if (completed !== undefined && completed !== null) {
        todo.completed = completed === true;
      }

      const updatedTodo = await todo.save();

      res.status(200).json({
        success: true,
        data: updatedTodo,
        message: 'Todo updated successfully'
      });
    } catch (e) {
      console.error('Error updating todo:', e);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Delete a todo
  public async deleteTodo(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const todo = await Todo.findByIdAndDelete(id);

      if (!todo) {
        res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Todo deleted successfully'
      });
    } catch (e) {
      console.error('Error deleting todo:', e);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
}
