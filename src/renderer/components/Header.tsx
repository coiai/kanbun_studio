import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box
} from '@mui/material';
import {
  Add as AddIcon,
  FolderOpen as FolderOpenIcon,
  Save as SaveIcon,
  Visibility as VisibilityIcon,
  GetApp as GetAppIcon
} from '@mui/icons-material';

interface HeaderProps {
  projectName: string;
  onNewProject: () => void;
  onOpenProject: () => void;
  onSaveProject: () => void;
  onTogglePreview: () => void;
  onExport: (format: 'pdf' | 'docx' | 'json' | 'text') => void;
  isPreviewMode: boolean;
  lastSaved: string | null;
}

export const Header: React.FC<HeaderProps> = ({
  projectName,
  onNewProject,
  onOpenProject,
  onSaveProject,
  onTogglePreview,
  onExport,
  isPreviewMode,
  lastSaved
}) => {
  const [exportAnchorEl, setExportAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleExportClick = (event: React.MouseEvent<HTMLElement>) => {
    setExportAnchorEl(event.currentTarget);
  };

  const handleExportClose = () => {
    setExportAnchorEl(null);
  };

  const handleExportFormat = (format: 'pdf' | 'docx' | 'json' | 'text') => {
    onExport(format);
    handleExportClose();
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#2c3e50' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 0, mr: 4 }}>
          漢文スタジオ
        </Typography>

        <Button
          color="inherit"
          startIcon={<AddIcon />}
          onClick={onNewProject}
          sx={{ mr: 1 }}
        >
          新規作成
        </Button>

        <Button
          color="inherit"
          startIcon={<FolderOpenIcon />}
          onClick={onOpenProject}
          sx={{ mr: 1 }}
        >
          開く
        </Button>

        <Button
          color="inherit"
          startIcon={<SaveIcon />}
          onClick={onSaveProject}
          sx={{ mr: 1 }}
        >
          保存
        </Button>

        <Button
          color="inherit"
          startIcon={<VisibilityIcon />}
          onClick={onTogglePreview}
          sx={{ mr: 1 }}
          variant={isPreviewMode ? 'outlined' : 'text'}
        >
          {isPreviewMode ? '編集モード' : 'プレビュー'}
        </Button>

        <Button
          color="inherit"
          startIcon={<GetAppIcon />}
          onClick={handleExportClick}
          sx={{ mr: 1 }}
        >
          エクスポート
        </Button>

        <Menu
          anchorEl={exportAnchorEl}
          open={Boolean(exportAnchorEl)}
          onClose={handleExportClose}
        >
          <MenuItem onClick={() => handleExportFormat('pdf')}>PDF</MenuItem>
          <MenuItem onClick={() => handleExportFormat('docx')}>Word (DOCX)</MenuItem>
          <MenuItem onClick={() => handleExportFormat('text')}>テキスト</MenuItem>
          <MenuItem onClick={() => handleExportFormat('json')}>JSON</MenuItem>
        </Menu>

        <Box sx={{ flexGrow: 1 }} />

        <Typography variant="body2" sx={{ mr: 2 }}>
          {projectName || '無題のプロジェクト'}
        </Typography>

        {lastSaved && (
          <Typography variant="caption" sx={{ color: '#bdc3c7' }}>
            最終保存: {new Date(lastSaved).toLocaleTimeString('ja-JP')}
          </Typography>
        )}
      </Toolbar>
    </AppBar>
  );
};
