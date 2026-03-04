import { Router } from 'express';
import {
  getAllTodos,
  createTodo,
  updateTodo,
  toggleDone,
  deleteTodo,
} from './todo.controller';
import { createTodoSchema, updateTodoSchema } from './todo.validators';
import validate from '../../utils/validate';

const router = Router();

router.route('/').get(getAllTodos).post(validate(createTodoSchema), createTodo);
router
  .route('/:id')
  .put(validate(updateTodoSchema), updateTodo)
  .delete(deleteTodo);
router.route('/:id/done').patch(toggleDone);

export default router;
