import {
  TableRow,
  TableCell,
  Switch,
  IconButton,
  Tooltip,
  Typography,
  Box,
  FormControlLabel,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Todo } from '../../types/todo.types';
import { useToggleDone, useDeleteTodo } from './hooks/useTodos';

interface TodoRowProps {
  todo: Todo;
  isSelected: boolean;
  onEdit: (todo: Todo) => void;
  onError: (message: string) => void;
}

const TodoRow = ({ todo, isSelected, onEdit, onError }: TodoRowProps) => {
  const toggleDone = useToggleDone();
  const deleteTodo = useDeleteTodo();

  const handleToggle = () => {
    toggleDone.mutate(todo._id, {
      onError: () => onError('Failed to update todo status. Please try again.'),
    });
  };

  const handleDelete = () => {
    deleteTodo.mutate(todo._id, {
      onError: () => onError('Failed to delete todo. Please try again.'),
    });
  };

  return (
    <TableRow
      hover
      selected={isSelected}
      sx={{
        opacity: todo.done ? 0.55 : 1,
        transition: 'opacity 0.2s ease',
      }}
    >
      <TableCell>
        <Box>
          <Typography
            variant="body2"
            sx={{
              textDecoration: todo.done ? 'line-through' : 'none',
              fontWeight: 500,
              transition: 'text-decoration 0.2s ease',
            }}
          >
            {todo.title}
          </Typography>
          {todo.description && (
            <Typography variant="caption" color="text.secondary">
              {todo.description}
            </Typography>
          )}
        </Box>
      </TableCell>

      <TableCell>
        <FormControlLabel
          control={
            <Switch
              checked={todo.done}
              onChange={handleToggle}
              disabled={toggleDone.isPending}
              size="small"
              color="success"
            />
          }
          label={
            <Typography
              variant="caption"
              fontWeight={600}
              color={todo.done ? 'success.main' : 'warning.main'}
            >
              {todo.done ? 'Done' : 'In Progress'}
            </Typography>
          }
        />
      </TableCell>

      <TableCell align="right">
        <Tooltip title="Edit">
          <IconButton size="small" onClick={() => onEdit(todo)} color="primary">
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton
            size="small"
            onClick={handleDelete}
            color="error"
            disabled={deleteTodo.isPending}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
};

export default TodoRow;
