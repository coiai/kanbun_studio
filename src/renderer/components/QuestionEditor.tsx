import React from 'react';
import {
  Box,
  TextField,
  Typography,
  Paper,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  IconButton,
  Divider
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { Question, QuestionType, Choice } from '../types';

interface QuestionEditorProps {
  question: Question;
  questionIndex: number;
  onQuestionChange: (question: Question) => void;
  onDeleteQuestion: () => void;
}

export const QuestionEditor: React.FC<QuestionEditorProps> = ({
  question,
  questionIndex,
  onQuestionChange,
  onDeleteQuestion
}) => {
  const handleTypeChange = (type: QuestionType) => {
    const updatedQuestion = { ...question, type };
    if (type === 'multiple_choice' && !question.choices) {
      updatedQuestion.choices = [
        { id: `${Date.now()}-1`, text: '' },
        { id: `${Date.now()}-2`, text: '' },
        { id: `${Date.now()}-3`, text: '' },
        { id: `${Date.now()}-4`, text: '' }
      ];
    }
    onQuestionChange(updatedQuestion);
  };

  const handleQuestionTextChange = (text: string) => {
    onQuestionChange({ ...question, questionText: text });
  };

  const handleCorrectAnswerChange = (answer: string) => {
    onQuestionChange({ ...question, correctAnswer: answer });
  };

  const handleExplanationChange = (explanation: string) => {
    onQuestionChange({ ...question, explanation });
  };

  const handleAddChoice = () => {
    const newChoice: Choice = { id: `${Date.now()}`, text: '' };
    const choices = question.choices || [];
    onQuestionChange({ ...question, choices: [...choices, newChoice] });
  };

  const handleChoiceChange = (index: number, text: string) => {
    const choices = [...(question.choices || [])];
    choices[index] = { ...choices[index], text };
    onQuestionChange({ ...question, choices });
  };

  const handleDeleteChoice = (index: number) => {
    const choices = (question.choices || []).filter((_, i) => i !== index);
    onQuestionChange({ ...question, choices });
  };

  const getQuestionTypeLabel = (type: QuestionType): string => {
    const labels: Record<QuestionType, string> = {
      reading: '読み（返り点・送り仮名）',
      meaning: '意味（現代語訳）',
      grammar: '文法・語法（句法）',
      multiple_choice: '選択式問題（四択）',
      short_answer: '記述式問題（短文回答）'
    };
    return labels[type];
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">
          問題 {questionIndex + 1}
        </Typography>
        <IconButton onClick={onDeleteQuestion} color="error" size="small">
          <DeleteIcon />
        </IconButton>
      </Box>

      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>問題タイプ</InputLabel>
        <Select
          value={question.type}
          label="問題タイプ"
          onChange={(e) => handleTypeChange(e.target.value as QuestionType)}
        >
          <MenuItem value="reading">{getQuestionTypeLabel('reading')}</MenuItem>
          <MenuItem value="meaning">{getQuestionTypeLabel('meaning')}</MenuItem>
          <MenuItem value="grammar">{getQuestionTypeLabel('grammar')}</MenuItem>
          <MenuItem value="multiple_choice">{getQuestionTypeLabel('multiple_choice')}</MenuItem>
          <MenuItem value="short_answer">{getQuestionTypeLabel('short_answer')}</MenuItem>
        </Select>
      </FormControl>

      <TextField
        fullWidth
        multiline
        rows={3}
        label="問題文"
        value={question.questionText}
        onChange={(e) => handleQuestionTextChange(e.target.value)}
        placeholder="問題文を入力してください"
        sx={{ mb: 2 }}
      />

      {question.type === 'multiple_choice' && (
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="subtitle2">選択肢</Typography>
            <Button
              startIcon={<AddIcon />}
              onClick={handleAddChoice}
              size="small"
              variant="outlined"
            >
              選択肢を追加
            </Button>
          </Box>
          {(question.choices || []).map((choice, index) => (
            <Box key={choice.id} sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'center' }}>
              <Typography sx={{ minWidth: 30 }}>
                {String.fromCharCode(65 + index)}.
              </Typography>
              <TextField
                fullWidth
                value={choice.text}
                onChange={(e) => handleChoiceChange(index, e.target.value)}
                placeholder={`選択肢${index + 1}`}
                size="small"
              />
              <IconButton
                onClick={() => handleDeleteChoice(index)}
                color="error"
                size="small"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
        </Box>
      )}

      <Divider sx={{ my: 2 }} />

      <TextField
        fullWidth
        label="正答"
        value={question.correctAnswer}
        onChange={(e) => handleCorrectAnswerChange(e.target.value)}
        placeholder={
          question.type === 'multiple_choice'
            ? '正答の選択肢（例: A, B, C, D）'
            : '正答を入力してください'
        }
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        multiline
        rows={3}
        label="解説（教師用）"
        value={question.explanation}
        onChange={(e) => handleExplanationChange(e.target.value)}
        placeholder="解説を入力してください"
      />
    </Paper>
  );
};
