import React from 'react';
import {
  Box,
  TextField,
  Typography,
  Button,
  Paper,
  Alert
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { Problem, Question } from '../types';
import { KanbunEditor } from './KanbunEditor';
import { QuestionEditor } from './QuestionEditor';
import { validateProblem } from '../utils/validation';

interface ProblemEditorProps {
  problem: Problem;
  onProblemChange: (problem: Problem) => void;
}

export const ProblemEditor: React.FC<ProblemEditorProps> = ({
  problem,
  onProblemChange
}) => {
  const handleTitleChange = (title: string) => {
    onProblemChange({ ...problem, title, updatedAt: new Date().toISOString() });
  };

  const handleKanbunTextChange = (kanbunText: typeof problem.kanbunText) => {
    onProblemChange({ ...problem, kanbunText, updatedAt: new Date().toISOString() });
  };

  const handleShowPunctuationChange = (show: boolean) => {
    onProblemChange({ ...problem, showPunctuation: show, updatedAt: new Date().toISOString() });
  };

  const handleShowLineNumbersChange = (show: boolean) => {
    onProblemChange({ ...problem, showLineNumbers: show, updatedAt: new Date().toISOString() });
  };

  const handleAddQuestion = () => {
    const newQuestion: Question = {
      id: `question-${Date.now()}`,
      type: 'reading',
      questionText: '',
      correctAnswer: '',
      explanation: ''
    };
    onProblemChange({
      ...problem,
      questions: [...problem.questions, newQuestion],
      updatedAt: new Date().toISOString()
    });
  };

  const handleQuestionChange = (index: number, question: Question) => {
    const newQuestions = [...problem.questions];
    newQuestions[index] = question;
    onProblemChange({ ...problem, questions: newQuestions, updatedAt: new Date().toISOString() });
  };

  const handleDeleteQuestion = (index: number) => {
    const newQuestions = problem.questions.filter((_, i) => i !== index);
    onProblemChange({ ...problem, questions: newQuestions, updatedAt: new Date().toISOString() });
  };

  const validationErrors = validateProblem(problem);

  return (
    <Box sx={{ p: 3 }}>
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          問題編集
        </Typography>
        <TextField
          fullWidth
          label="問題タイトル"
          value={problem.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="問題のタイトルを入力してください"
          sx={{ mb: 2 }}
        />
      </Paper>

      {validationErrors.length > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            入力エラー:
          </Typography>
          {validationErrors.map((error, index) => (
            <Typography key={index} variant="body2">
              • {error.message}
            </Typography>
          ))}
        </Alert>
      )}

      <KanbunEditor
        kanbunText={problem.kanbunText}
        showPunctuation={problem.showPunctuation}
        showLineNumbers={problem.showLineNumbers}
        onKanbunTextChange={handleKanbunTextChange}
        onShowPunctuationChange={handleShowPunctuationChange}
        onShowLineNumbersChange={handleShowLineNumbersChange}
      />

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">設問</Typography>
          <Button
            startIcon={<AddIcon />}
            onClick={handleAddQuestion}
            variant="contained"
          >
            設問を追加
          </Button>
        </Box>

        {problem.questions.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
            設問がありません。「設問を追加」ボタンをクリックして設問を作成してください。
          </Typography>
        ) : (
          problem.questions.map((question, index) => (
            <QuestionEditor
              key={question.id}
              question={question}
              questionIndex={index}
              onQuestionChange={(q) => handleQuestionChange(index, q)}
              onDeleteQuestion={() => handleDeleteQuestion(index)}
            />
          ))
        )}
      </Paper>
    </Box>
  );
};
