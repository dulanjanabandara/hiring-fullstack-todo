import { useState } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Paper,
  Snackbar,
  Alert,
  Container,
} from '@mui/material';
import ChecklistRtlIcon from '@mui/icons-material/ChecklistRtl';
import type { Todo } from '../types/todo.types';
import TodoTable from '../features/todos/TodoTable';
import TodoForm from '../features/todos/TodoForm';

interface SnackbarState {
  open: boolean;
  message: string;
  severity: 'success' | 'error';
}

const App = () => {
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: '',
    severity: 'success',
  });

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bgcolor: 'grey.50',
      }}
    >
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <ChecklistRtlIcon sx={{ mr: 1.5 }} />
          <Typography variant="h6" fontWeight={700} letterSpacing={0.5}>
            Todo App
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ flex: 1, py: 4 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' },
            gap: 3,
            alignItems: 'start',
          }}
        >
          <Paper
            elevation={0}
            variant="outlined"
            sx={{ p: 3, borderRadius: 2 }}
          >
            <TodoTable
              selectedTodoId={selectedTodo?._id ?? null}
              onEdit={setSelectedTodo}
              onError={(msg) => showSnackbar(msg, 'error')}
            />
          </Paper>

          <Paper
            elevation={0}
            variant="outlined"
            sx={{
              p: 3,
              borderRadius: 2,
              position: { md: 'sticky' },
              top: { md: 24 },
            }}
          >
            <TodoForm
              selectedTodo={selectedTodo}
              onSuccess={(msg) => showSnackbar(msg, 'success')}
              onError={(msg) => showSnackbar(msg, 'error')}
              onCancel={() => setSelectedTodo(null)}
            />
          </Paper>
        </Box>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default App;
