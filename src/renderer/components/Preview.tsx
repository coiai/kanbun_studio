import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Divider,
  Button,
  Switch,
  FormControlLabel
} from '@mui/material';
import { Print as PrintIcon } from '@mui/icons-material';
import { Problem } from '../types';

interface PreviewProps {
  problem: Problem;
  showAnswers: boolean;
  onShowAnswersChange: (show: boolean) => void;
}

export const Preview: React.FC<PreviewProps> = ({
  problem,
  showAnswers,
  onShowAnswersChange
}) => {
  const handlePrint = () => {
    window.print();
  };

  const renderTextWithLineNumbers = (text: string, showLineNumbers: boolean) => {
    if (!showLineNumbers) return text;
    const lines = text.split('\n');
    return lines.map((line, index) => `${index + 1}. ${line}`).join('\n');
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">プレビュー</Typography>
        <Box>
          <FormControlLabel
            control={
              <Switch
                checked={showAnswers}
                onChange={(e) => onShowAnswersChange(e.target.checked)}
              />
            }
            label="正答を表示"
          />
          <Button
            startIcon={<PrintIcon />}
            onClick={handlePrint}
            variant="outlined"
            sx={{ ml: 2 }}
          >
            印刷
          </Button>
        </Box>
      </Box>

      <Paper elevation={3} sx={{ p: 4, backgroundColor: '#fff' }}>
        <Typography variant="h4" gutterBottom sx={{ textAlign: 'center', mb: 4 }}>
          {problem.title}
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            【原文】
          </Typography>
          <Typography
            variant="body1"
            sx={{
              whiteSpace: 'pre-wrap',
              fontFamily: 'serif',
              fontSize: '1.1rem',
              lineHeight: 2,
              p: 2,
              backgroundColor: '#fafafa',
              borderRadius: 1
            }}
          >
            {renderTextWithLineNumbers(
              problem.kanbunText.originalText,
              problem.showLineNumbers
            )}
          </Typography>
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            【書き下し文】
          </Typography>
          <Typography
            variant="body1"
            sx={{
              whiteSpace: 'pre-wrap',
              fontFamily: 'serif',
              fontSize: '1.1rem',
              lineHeight: 2,
              p: 2,
              backgroundColor: '#fafafa',
              borderRadius: 1
            }}
          >
            {problem.kanbunText.kakikudashi}
          </Typography>
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            【現代語訳】
          </Typography>
          <Typography
            variant="body1"
            sx={{
              whiteSpace: 'pre-wrap',
              fontSize: '1rem',
              lineHeight: 1.8,
              p: 2,
              backgroundColor: '#fafafa',
              borderRadius: 1
            }}
          >
            {problem.kanbunText.modernTranslation}
          </Typography>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
          【問題】
        </Typography>

        {problem.questions.map((question, index) => (
          <Box key={question.id} sx={{ mb: 4 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
              問{index + 1}. {question.questionText}
            </Typography>

            {question.type === 'multiple_choice' && question.choices && (
              <Box sx={{ pl: 2, mb: 2 }}>
                {question.choices.map((choice, choiceIndex) => (
                  <Typography key={choice.id} variant="body1" sx={{ mb: 1 }}>
                    {String.fromCharCode(65 + choiceIndex)}. {choice.text}
                  </Typography>
                ))}
              </Box>
            )}

            {showAnswers && (
              <Box
                sx={{
                  mt: 2,
                  p: 2,
                  backgroundColor: '#e8f5e9',
                  borderRadius: 1,
                  borderLeft: '4px solid #4caf50'
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  【正答】 {question.correctAnswer}
                </Typography>
                {question.explanation && (
                  <Typography variant="body2" sx={{ color: '#555' }}>
                    【解説】 {question.explanation}
                  </Typography>
                )}
              </Box>
            )}
          </Box>
        ))}
      </Paper>
    </Box>
  );
};
