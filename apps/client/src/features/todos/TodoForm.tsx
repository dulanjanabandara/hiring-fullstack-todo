import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import {
  Box,
  TextField,
  Button,
  Typography,
  Divider,
  CircularProgress,
  InputAdornment,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import type { Todo } from '../../types/todo.types';
import { useCreateTodo, useUpdateTodo } from './hooks/useTodos';

interface FormValues {
  title: string;
  description: string;
}

interface TodoFormProps {
  selectedTodo: Todo | null;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
  onCancel: () => void;
}

const isNumericOnly = (value: string) =>
  value.trim().length > 0 && /^\d+$/.test(value.trim());

const NumericWarningAdornment = ({ field }: { field: string }) => (
  <InputAdornment position="end">
    <Tooltip
      title={`"${field}" is all numbers. Is that intentional?`}
      placement="top"
      arrow
    >
      <WarningAmberIcon
        fontSize="small"
        sx={{ color: 'warning.main', cursor: 'help' }}
      />
    </Tooltip>
  </InputAdornment>
);

const TodoForm = ({
  selectedTodo,
  onSuccess,
  onError,
  onCancel,
}: TodoFormProps) => {
  const isEditing = selectedTodo !== null;
  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<FormValues>({ defaultValues: { title: '', description: '' } });

  const titleValue = useWatch({ control, name: 'title' });
  const descriptionValue = useWatch({ control, name: 'description' });

  const titleIsNumeric = isNumericOnly(titleValue);
  const descriptionIsNumeric = isNumericOnly(descriptionValue);

  useEffect(() => {
    if (selectedTodo) {
      reset({
        title: selectedTodo.title,
        description: selectedTodo.description ?? '',
      });
    } else {
      reset({ title: '', description: '' });
    }
  }, [selectedTodo, reset]);

  const isPending = createTodo.isPending || updateTodo.isPending;

  const onSubmit = (values: FormValues) => {
    const payload = {
      title: values.title.trim(),
      description: values.description.trim() || undefined,
    };

    if (isEditing) {
      updateTodo.mutate(
        { id: selectedTodo._id, payload },
        {
          onSuccess: () => {
            onSuccess('Todo updated successfully!');
            onCancel();
          },
          onError: () => onError('Failed to update todo. Please try again.'),
        }
      );
    } else {
      createTodo.mutate(payload, {
        onSuccess: () => {
          onSuccess('Todo created successfully!');
          reset();
        },
        onError: () => onError('Failed to create todo. Please try again.'),
      });
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h6" fontWeight={600} mb={1}>
        {isEditing ? 'Edit Todo' : 'Add New Todo'}
      </Typography>
      <Divider sx={{ mb: 3 }} />

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, flex: 1 }}
        noValidate
      >
        <TextField
          label="Title"
          size="small"
          fullWidth
          required
          autoComplete="off"
          error={!!errors.title}
          helperText={
            errors.title?.message ||
            (titleIsNumeric
              ? 'This looks like a number. Is that the right title?'
              : undefined)
          }
          slotProps={{
            inputLabel: { shrink: true },
            input: {
              endAdornment: titleIsNumeric ? (
                <NumericWarningAdornment field="Title" />
              ) : undefined,
            },
            formHelperText: {
              sx: {
                color:
                  titleIsNumeric && !errors.title ? 'warning.main' : undefined,
              },
            },
          }}
          {...register('title', {
            required: 'Title is required',
            validate: (v) => v.trim().length > 0 || 'Title cannot be blank',
          })}
        />

        <TextField
          label="Description"
          size="small"
          fullWidth
          multiline
          rows={4}
          autoComplete="off"
          placeholder="Optional"
          helperText={
            descriptionIsNumeric
              ? 'This looks like a number. Is that the right description?'
              : undefined
          }
          slotProps={{
            inputLabel: { shrink: true },
            input: {
              endAdornment: descriptionIsNumeric ? (
                <NumericWarningAdornment field="Description" />
              ) : undefined,
            },
            formHelperText: {
              sx: { color: descriptionIsNumeric ? 'warning.main' : undefined },
            },
          }}
          {...register('description')}
        />

        <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto' }}>
          {isEditing && (
            <Button
              variant="outlined"
              fullWidth
              onClick={onCancel}
              disabled={isPending}
            >
              Cancel
            </Button>
          )}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={isPending}
            startIcon={
              isPending ? (
                <CircularProgress size={16} color="inherit" />
              ) : isEditing ? (
                <SaveIcon />
              ) : (
                <AddIcon />
              )
            }
          >
            {isPending ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Todo'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default TodoForm;
