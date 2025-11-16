import { Problem, Question, ValidationError, Project } from '../types';

export const validateQuestion = (question: Question): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!question.questionText || question.questionText.trim() === '') {
    errors.push({
      field: 'questionText',
      message: '問題文を入力してください'
    });
  }

  if (question.type === 'multiple_choice') {
    if (!question.choices || question.choices.length === 0) {
      errors.push({
        field: 'choices',
        message: '選択肢を追加してください'
      });
    } else {
      const emptyChoices = question.choices.filter(c => !c.text || c.text.trim() === '');
      if (emptyChoices.length > 0) {
        errors.push({
          field: 'choices',
          message: '空の選択肢があります'
        });
      }
    }
  }

  if (!question.correctAnswer || question.correctAnswer.trim() === '') {
    errors.push({
      field: 'correctAnswer',
      message: '正答を設定してください'
    });
  }

  return errors;
};

export const validateProblem = (problem: Problem): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!problem.title || problem.title.trim() === '') {
    errors.push({
      field: 'title',
      message: 'タイトルを入力してください'
    });
  }

  if (!problem.kanbunText.originalText || problem.kanbunText.originalText.trim() === '') {
    errors.push({
      field: 'originalText',
      message: '原文を入力してください'
    });
  }

  if (problem.questions.length === 0) {
    errors.push({
      field: 'questions',
      message: '少なくとも1つの問題を作成してください'
    });
  }

  problem.questions.forEach((question, index) => {
    const questionErrors = validateQuestion(question);
    questionErrors.forEach(error => {
      errors.push({
        field: `question[${index}].${error.field}`,
        message: `問題${index + 1}: ${error.message}`
      });
    });
  });

  return errors;
};

export const validateProject = (project: Project): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!project.name || project.name.trim() === '') {
    errors.push({
      field: 'name',
      message: 'プロジェクト名を入力してください'
    });
  }

  if (project.problems.length === 0) {
    errors.push({
      field: 'problems',
      message: '少なくとも1つの問題を作成してください'
    });
  }

  project.problems.forEach((problem, index) => {
    const problemErrors = validateProblem(problem);
    problemErrors.forEach(error => {
      errors.push({
        field: `problem[${index}].${error.field}`,
        message: `問題セット${index + 1}: ${error.message}`
      });
    });
  });

  return errors;
};

export const canSaveProject = (project: Project): boolean => {
  const errors = validateProject(project);
  return errors.length === 0;
};

export const canSaveProblem = (problem: Problem): boolean => {
  const errors = validateProblem(problem);
  return errors.length === 0;
};
