import React, { useState, useEffect, useCallback } from 'react';
import { Box, ThemeProvider, createTheme, CssBaseline, Snackbar, Alert } from '@mui/material';
import { Header } from './components/Header';
import { ProblemList } from './components/ProblemList';
import { ProblemEditor } from './components/ProblemEditor';
import { Preview } from './components/Preview';
import { Project, Problem, AppState, ExportOptions } from './types';
import {
  saveProject,
  loadProject,
  saveAppState,
  loadAppState,
  downloadJSON,
  readJSONFile
} from './utils/storage';
import { validateProject } from './utils/validation';
import { exportProblem, exportToJSON } from './utils/export';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2c3e50',
    },
    secondary: {
      main: '#3498db',
    },
  },
});

const createEmptyProblem = (): Problem => ({
  id: `problem-${Date.now()}`,
  title: '',
  kanbunText: {
    originalText: '',
    kakikudashi: '',
    modernTranslation: '',
    rubyTexts: []
  },
  questions: [],
  showPunctuation: false,
  showLineNumbers: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

const createEmptyProject = (): Project => ({
  id: `project-${Date.now()}`,
  name: '無題のプロジェクト',
  problems: [createEmptyProblem()],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

export const App: React.FC = () => {
  const [currentProject, setCurrentProject] = useState<Project>(createEmptyProject());
  const [currentProblemId, setCurrentProblemId] = useState<string | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error' | 'warning'>('success');

  useEffect(() => {
    const savedState = loadAppState();
    if (savedState && savedState.currentProject) {
      setCurrentProject(savedState.currentProject);
      setCurrentProblemId(savedState.currentProblemId);
      setIsPreviewMode(savedState.isPreviewMode);
      setShowAnswers(savedState.showAnswers);
      setLastSaved(savedState.lastSaved);
    } else if (currentProject.problems.length > 0) {
      setCurrentProblemId(currentProject.problems[0].id);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      handleAutoSave();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentProject, currentProblemId, isPreviewMode, showAnswers]);

  const handleAutoSave = useCallback(() => {
    try {
      const appState: AppState = {
        currentProject,
        currentProblemId,
        isPreviewMode,
        showAnswers,
        autoSaveEnabled: true,
        lastSaved: new Date().toISOString()
      };
      saveAppState(appState);
      saveProject(currentProject);
      setLastSaved(appState.lastSaved);
    } catch (error) {
      console.error('Auto-save failed:', error);
    }
  }, [currentProject, currentProblemId, isPreviewMode, showAnswers]);

  const showSnackbar = (message: string, severity: 'success' | 'error' | 'warning' = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleNewProject = () => {
    const newProject = createEmptyProject();
    setCurrentProject(newProject);
    setCurrentProblemId(newProject.problems[0].id);
    setIsPreviewMode(false);
    showSnackbar('新しいプロジェクトを作成しました');
  };

  const handleOpenProject = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        try {
          const projectData = await readJSONFile(file);
          setCurrentProject(projectData);
          setCurrentProblemId(projectData.problems[0]?.id || null);
          showSnackbar('プロジェクトを読み込みました');
        } catch (error) {
          showSnackbar('プロジェクトの読み込みに失敗しました', 'error');
        }
      }
    };
    input.click();
  };

  const handleSaveProject = () => {
    const errors = validateProject(currentProject);
    if (errors.length > 0) {
      showSnackbar('入力エラーがあります。修正してください', 'warning');
      return;
    }

    try {
      saveProject(currentProject);
      const now = new Date().toISOString();
      setLastSaved(now);
      showSnackbar('プロジェクトを保存しました');
    } catch (error) {
      showSnackbar('保存に失敗しました', 'error');
    }
  };

  const handleTogglePreview = () => {
    setIsPreviewMode(!isPreviewMode);
  };

  const handleExport = async (format: 'pdf' | 'docx' | 'json' | 'text') => {
    const currentProblem = currentProject.problems.find(p => p.id === currentProblemId);
    if (!currentProblem) {
      showSnackbar('問題が選択されていません', 'error');
      return;
    }

    try {
      if (format === 'json') {
        exportToJSON(currentProject);
      } else {
        const options: ExportOptions = {
          format,
          includeAnswers: showAnswers,
          includePunctuation: currentProblem.showPunctuation,
          includeLineNumbers: currentProblem.showLineNumbers
        };
        await exportProblem(currentProblem, options);
      }
      showSnackbar(`${format.toUpperCase()}形式でエクスポートしました`);
    } catch (error) {
      showSnackbar('エクスポートに失敗しました', 'error');
    }
  };

  const handleProblemSelect = (problemId: string) => {
    setCurrentProblemId(problemId);
    setIsPreviewMode(false);
  };

  const handleProblemAdd = () => {
    const newProblem = createEmptyProblem();
    const updatedProject = {
      ...currentProject,
      problems: [...currentProject.problems, newProblem],
      updatedAt: new Date().toISOString()
    };
    setCurrentProject(updatedProject);
    setCurrentProblemId(newProblem.id);
    showSnackbar('新しい問題を追加しました');
  };

  const handleProblemDelete = (problemId: string) => {
    if (currentProject.problems.length === 1) {
      showSnackbar('最後の問題は削除できません', 'warning');
      return;
    }

    const updatedProblems = currentProject.problems.filter(p => p.id !== problemId);
    const updatedProject = {
      ...currentProject,
      problems: updatedProblems,
      updatedAt: new Date().toISOString()
    };
    setCurrentProject(updatedProject);

    if (currentProblemId === problemId) {
      setCurrentProblemId(updatedProblems[0].id);
    }
    showSnackbar('問題を削除しました');
  };

  const handleProblemReorder = (fromIndex: number, toIndex: number) => {
    const newProblems = [...currentProject.problems];
    const [movedProblem] = newProblems.splice(fromIndex, 1);
    newProblems.splice(toIndex, 0, movedProblem);

    const updatedProject = {
      ...currentProject,
      problems: newProblems,
      updatedAt: new Date().toISOString()
    };
    setCurrentProject(updatedProject);
  };

  const handleProblemChange = (updatedProblem: Problem) => {
    const updatedProblems = currentProject.problems.map(p =>
      p.id === updatedProblem.id ? updatedProblem : p
    );
    const updatedProject = {
      ...currentProject,
      problems: updatedProblems,
      updatedAt: new Date().toISOString()
    };
    setCurrentProject(updatedProject);
  };

  const currentProblem = currentProject.problems.find(p => p.id === currentProblemId);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <Header
          projectName={currentProject.name}
          onNewProject={handleNewProject}
          onOpenProject={handleOpenProject}
          onSaveProject={handleSaveProject}
          onTogglePreview={handleTogglePreview}
          onExport={handleExport}
          isPreviewMode={isPreviewMode}
          lastSaved={lastSaved}
        />

        <Box sx={{ flex: 1, overflow: 'hidden', display: 'flex', height: '100%' }}>
          <Box sx={{ width: '25%', height: '100%', borderRight: '1px solid #ddd', overflow: 'auto' }}>
            <ProblemList
              problems={currentProject.problems}
              currentProblemId={currentProblemId}
              onProblemSelect={handleProblemSelect}
              onProblemAdd={handleProblemAdd}
              onProblemDelete={handleProblemDelete}
              onProblemReorder={handleProblemReorder}
            />
          </Box>

          <Box sx={{ width: '75%', height: '100%', overflow: 'auto' }}>
            {currentProblem && (
              isPreviewMode ? (
                <Preview
                  problem={currentProblem}
                  showAnswers={showAnswers}
                  onShowAnswersChange={setShowAnswers}
                />
              ) : (
                <ProblemEditor
                  problem={currentProblem}
                  onProblemChange={handleProblemChange}
                />
              )
            )}
          </Box>
        </Box>

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={() => setSnackbarOpen(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={() => setSnackbarOpen(false)}
            severity={snackbarSeverity}
            sx={{ width: '100%' }}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
};
