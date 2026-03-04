import { Request, Response, NextFunction } from 'express';
import Todo from './todo.schema';
import AppError from '../../utils/appError';

export const getAllTodos = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json({ status: 'success', data: todos });
  } catch (err) {
    next(err);
  }
};

export const createTodo = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const todo = await Todo.create(req.body);
    res.status(201).json({ status: 'success', data: todo });
  } catch (err) {
    next(err);
  }
};

export const updateTodo = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      next(new AppError('No todo found with that ID', 404));
      return;
    }

    res.status(200).json({ status: 'success', data: todo });
  } catch (err) {
    next(err);
  }
};

export const toggleDone = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      next(new AppError('No todo found with that ID', 404));
      return;
    }

    todo.done = !todo.done;
    await todo.save();

    res.status(200).json({ status: 'success', data: todo });
  } catch (err) {
    next(err);
  }
};

export const deleteTodo = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      next(new AppError('No todo found with that ID', 404));
      return;
    }

    res.status(204).json({ status: 'success', data: null });
  } catch (err) {
    next(err);
  }
};
