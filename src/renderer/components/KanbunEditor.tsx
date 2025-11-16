import React from 'react';
import {
  Box,
  TextField,
  Typography,
  Paper,
  Switch,
  FormControlLabel,
  Divider,
  Button,
  IconButton
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { KanbunText, RubyText } from '../types';

interface KanbunEditorProps {
  kanbunText: KanbunText;
  showPunctuation: boolean;
  showLineNumbers: boolean;
  onKanbunTextChange: (kanbunText: KanbunText) => void;
  onShowPunctuationChange: (show: boolean) => void;
  onShowLineNumbersChange: (show: boolean) => void;
}

export const KanbunEditor: React.FC<KanbunEditorProps> = ({
  kanbunText,
  showPunctuation,
  showLineNumbers,
  onKanbunTextChange,
  onShowPunctuationChange,
  onShowLineNumbersChange
}) => {
  const handleOriginalTextChange = (value: string) => {
    onKanbunTextChange({ ...kanbunText, originalText: value });
  };

  const handleKakikudashiChange = (value: string) => {
    onKanbunTextChange({ ...kanbunText, kakikudashi: value });
  };

  const handleModernTranslationChange = (value: string) => {
    onKanbunTextChange({ ...kanbunText, modernTranslation: value });
  };

  const handleAddRuby = () => {
    const newRuby: RubyText = { text: '', ruby: '' };
    onKanbunTextChange({
      ...kanbunText,
      rubyTexts: [...kanbunText.rubyTexts, newRuby]
    });
  };

  const handleRubyChange = (index: number, field: 'text' | 'ruby', value: string) => {
    const newRubyTexts = [...kanbunText.rubyTexts];
    newRubyTexts[index] = { ...newRubyTexts[index], [field]: value };
    onKanbunTextChange({ ...kanbunText, rubyTexts: newRubyTexts });
  };

  const handleDeleteRuby = (index: number) => {
    const newRubyTexts = kanbunText.rubyTexts.filter((_, i) => i !== index);
    onKanbunTextChange({ ...kanbunText, rubyTexts: newRubyTexts });
  };

  const renderTextWithLineNumbers = (text: string) => {
    if (!showLineNumbers) return text;
    const lines = text.split('\n');
    return lines.map((line, index) => `${index + 1}. ${line}`).join('\n');
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        漢文テキスト編集
      </Typography>

      <Box sx={{ mb: 3 }}>
        <FormControlLabel
          control={
            <Switch
              checked={showPunctuation}
              onChange={(e) => onShowPunctuationChange(e.target.checked)}
            />
          }
          label="句読点表示"
        />
        <FormControlLabel
          control={
            <Switch
              checked={showLineNumbers}
              onChange={(e) => onShowLineNumbersChange(e.target.checked)}
            />
          }
          label="行番号表示"
        />
      </Box>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          label="原文（漢文）"
          value={kanbunText.originalText}
          onChange={(e) => handleOriginalTextChange(e.target.value)}
          placeholder="漢文の原文を入力してください"
          variant="outlined"
        />

        <TextField
          fullWidth
          multiline
          rows={6}
          label="書き下し文"
          value={kanbunText.kakikudashi}
          onChange={(e) => handleKakikudashiChange(e.target.value)}
          placeholder="書き下し文を入力してください"
          variant="outlined"
        />

        <TextField
          fullWidth
          multiline
          rows={6}
          label="現代語訳"
          value={kanbunText.modernTranslation}
          onChange={(e) => handleModernTranslationChange(e.target.value)}
          placeholder="現代語訳を入力してください"
          variant="outlined"
        />
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle1" gutterBottom>
          ルビ（読み）
        </Typography>
        <Button
          startIcon={<AddIcon />}
          onClick={handleAddRuby}
          variant="outlined"
          size="small"
        >
          ルビを追加
        </Button>
      </Box>

      {kanbunText.rubyTexts.map((ruby, index) => (
        <Box key={index} sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
          <TextField
            label="漢字"
            value={ruby.text}
            onChange={(e) => handleRubyChange(index, 'text', e.target.value)}
            size="small"
            sx={{ flex: 1 }}
          />
          <TextField
            label="読み"
            value={ruby.ruby}
            onChange={(e) => handleRubyChange(index, 'ruby', e.target.value)}
            size="small"
            sx={{ flex: 1 }}
          />
          <IconButton
            onClick={() => handleDeleteRuby(index)}
            color="error"
            size="small"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      ))}

      <Divider sx={{ my: 3 }} />

      <Box sx={{ p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
        <Typography variant="subtitle2" gutterBottom>
          プレビュー
        </Typography>
        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', fontFamily: 'serif' }}>
          {renderTextWithLineNumbers(kanbunText.originalText || '（原文が入力されていません）')}
        </Typography>
      </Box>
    </Paper>
  );
};
