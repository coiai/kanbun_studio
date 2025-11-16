import { Project, AppState } from '../types';

const STORAGE_KEY = 'kanbun_studio_state';
const PROJECT_KEY_PREFIX = 'kanbun_project_';

export const saveToLocalStorage = (key: string, data: any): void => {
  try {
    const jsonData = JSON.stringify(data);
    localStorage.setItem(key, jsonData);
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
    throw error;
  }
};

export const loadFromLocalStorage = <T>(key: string): T | null => {
  try {
    const jsonData = localStorage.getItem(key);
    if (!jsonData) return null;
    return JSON.parse(jsonData) as T;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
};

export const saveAppState = (state: AppState): void => {
  saveToLocalStorage(STORAGE_KEY, state);
};

export const loadAppState = (): AppState | null => {
  return loadFromLocalStorage<AppState>(STORAGE_KEY);
};

export const saveProject = (project: Project): void => {
  const key = `${PROJECT_KEY_PREFIX}${project.id}`;
  saveToLocalStorage(key, project);
  
  const projectList = loadProjectList();
  if (!projectList.find(p => p.id === project.id)) {
    projectList.push({
      id: project.id,
      name: project.name,
      updatedAt: project.updatedAt
    });
    saveProjectList(projectList);
  }
};

export const loadProject = (projectId: string): Project | null => {
  const key = `${PROJECT_KEY_PREFIX}${projectId}`;
  return loadFromLocalStorage<Project>(key);
};

export const deleteProject = (projectId: string): void => {
  const key = `${PROJECT_KEY_PREFIX}${projectId}`;
  localStorage.removeItem(key);
  
  const projectList = loadProjectList();
  const updatedList = projectList.filter(p => p.id !== projectId);
  saveProjectList(updatedList);
};

interface ProjectListItem {
  id: string;
  name: string;
  updatedAt: string;
}

const PROJECT_LIST_KEY = 'kanbun_project_list';

export const saveProjectList = (list: ProjectListItem[]): void => {
  saveToLocalStorage(PROJECT_LIST_KEY, list);
};

export const loadProjectList = (): ProjectListItem[] => {
  return loadFromLocalStorage<ProjectListItem[]>(PROJECT_LIST_KEY) || [];
};

export const exportProjectToJSON = (project: Project): string => {
  return JSON.stringify(project, null, 2);
};

export const importProjectFromJSON = (jsonString: string): Project => {
  try {
    const project = JSON.parse(jsonString) as Project;
    return project;
  } catch (error) {
    console.error('Failed to import project from JSON:', error);
    throw new Error('Invalid JSON format');
  }
};

export const downloadJSON = (data: any, filename: string): void => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const readJSONFile = (file: File): Promise<any> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        resolve(json);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};
