import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Skeleton,
  Box,
  Alert,
  Chip,
  Stack,
} from '@mui/material';
import ChecklistIcon from '@mui/icons-material/Checklist';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import type { Todo } from '../../types/todo.types';
import { useTodos } from './hooks/useTodos';
import TodoRow from './TodoRow';

interface TodoTableProps {
  selectedTodoId: string | null;
  onEdit: (todo: Todo) => void;
  onError: (message: string) => void;
}

const SkeletonRows = () => (
  <>
    {[1, 2, 3].map((i) => (
      <TableRow key={i}>
        <TableCell>
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
        </TableCell>
        <TableCell>
          <Skeleton variant="rounded" width={60} height={24} />
        </TableCell>
        <TableCell align="right">
          <Skeleton
            variant="circular"
            width={28}
            height={28}
            sx={{ display: 'inline-block', mr: 1 }}
          />
          <Skeleton
            variant="circular"
            width={28}
            height={28}
            sx={{ display: 'inline-block' }}
          />
        </TableCell>
      </TableRow>
    ))}
  </>
);

const TodoTable = ({ selectedTodoId, onEdit, onError }: TodoTableProps) => {
  const { data: todos, isLoading, isError } = useTodos();

  const total = todos?.length ?? 0;
  const completed = todos?.filter((t) => t.done).length ?? 0;
  const inProgress = total - completed;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        <Typography variant="h6" fontWeight={600}>
          All Todos
        </Typography>
        {!isLoading && todos && (
          <Stack direction="row" spacing={1}>
            <Chip
              icon={<FormatListBulletedIcon />}
              label={`Total: ${total}`}
              size="small"
              variant="outlined"
            />
            <Chip
              icon={<CheckCircleOutlineIcon />}
              label={`Done: ${completed}`}
              size="small"
              color="success"
              variant="outlined"
            />
            <Chip
              icon={<RadioButtonUncheckedIcon />}
              label={`In Progress: ${inProgress}`}
              size="small"
              color="warning"
              variant="outlined"
            />
          </Stack>
        )}
      </Box>

      {isError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Failed to load todos. Please refresh the page.
        </Alert>
      )}

      <TableContainer component={Paper} variant="outlined" sx={{ flex: 1 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
              <TableCell sx={{ fontWeight: 600, width: 150 }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, width: 100 }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <SkeletonRows />
            ) : todos && todos.length > 0 ? (
              todos.map((todo) => (
                <TodoRow
                  key={todo._id}
                  todo={todo}
                  isSelected={selectedTodoId === todo._id}
                  onEdit={onEdit}
                  onError={onError}
                />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3}>
                  <Box
                    sx={{
                      py: 6,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 1,
                      color: 'text.secondary',
                    }}
                  >
                    <ChecklistIcon sx={{ fontSize: 40, opacity: 0.4 }} />
                    <Typography variant="body2">
                      No todos yet. Add one to get started!
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default TodoTable;
