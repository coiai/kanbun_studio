import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
  Typography,
  Paper,
  Button
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  DragIndicator as DragIndicatorIcon
} from '@mui/icons-material';
import { Problem } from '../types';

interface ProblemListProps {
  problems: Problem[];
  currentProblemId: string | null;
  onProblemSelect: (problemId: string) => void;
  onProblemAdd: () => void;
  onProblemDelete: (problemId: string) => void;
  onProblemReorder: (fromIndex: number, toIndex: number) => void;
}

export const ProblemList: React.FC<ProblemListProps> = ({
  problems,
  currentProblemId,
  onProblemSelect,
  onProblemAdd,
  onProblemDelete,
  onProblemReorder
}) => {
  const [draggedIndex, setDraggedIndex] = React.useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    
    onProblemReorder(draggedIndex, index);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <Paper elevation={2} sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">問題一覧</Typography>
        <Button
          startIcon={<AddIcon />}
          onClick={onProblemAdd}
          variant="contained"
          size="small"
        >
          追加
        </Button>
      </Box>

      <List sx={{ flex: 1, overflow: 'auto' }}>
        {problems.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 4 }}>
            問題がありません。「追加」ボタンをクリックして問題を作成してください。
          </Typography>
        ) : (
          problems.map((problem, index) => (
            <ListItem
              key={problem.id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              sx={{
                mb: 1,
                backgroundColor: currentProblemId === problem.id ? '#e3f2fd' : 'transparent',
                borderRadius: 1,
                cursor: 'move',
                '&:hover': {
                  backgroundColor: currentProblemId === problem.id ? '#e3f2fd' : '#f5f5f5'
                }
              }}
              secondaryAction={
                <IconButton
                  edge="end"
                  onClick={(e) => {
                    e.stopPropagation();
                    onProblemDelete(problem.id);
                  }}
                  size="small"
                >
                  <DeleteIcon />
                </IconButton>
              }
            >
              <DragIndicatorIcon sx={{ mr: 1, color: 'text.secondary' }} />
              <ListItemButton
                onClick={() => onProblemSelect(problem.id)}
                sx={{ borderRadius: 1 }}
              >
                <ListItemText
                  primary={problem.title || `問題 ${index + 1}`}
                  secondary={`${problem.questions.length}個の設問`}
                />
              </ListItemButton>
            </ListItem>
          ))
        )}
      </List>
    </Paper>
  );
};
