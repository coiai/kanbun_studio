import { saveAs } from 'file-saver';
import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { Problem, Project, ExportOptions } from '../types';

export const exportToPDF = async (
  problem: Problem,
  options: ExportOptions
): Promise<void> => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  let yPosition = 20;
  const lineHeight = 7;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;

  const addText = (text: string, fontSize: number = 12, isBold: boolean = false) => {
    if (yPosition > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
    }
    doc.setFontSize(fontSize);
    doc.text(text, margin, yPosition);
    yPosition += lineHeight;
  };

  addText(problem.title, 16, true);
  yPosition += 5;

  if (options.includeLineNumbers) {
    addText('【行番号表示: ON】', 10);
  }

  addText('【原文】', 14, true);
  const originalLines = problem.kanbunText.originalText.split('\n');
  originalLines.forEach((line, index) => {
    const lineText = options.includeLineNumbers ? `${index + 1}. ${line}` : line;
    addText(lineText, 12);
  });

  yPosition += 5;
  addText('【書き下し文】', 14, true);
  const kakikudashiLines = problem.kanbunText.kakikudashi.split('\n');
  kakikudashiLines.forEach(line => {
    addText(line, 12);
  });

  yPosition += 5;
  addText('【現代語訳】', 14, true);
  const translationLines = problem.kanbunText.modernTranslation.split('\n');
  translationLines.forEach(line => {
    addText(line, 12);
  });

  yPosition += 10;
  addText('【問題】', 14, true);
  problem.questions.forEach((question, index) => {
    yPosition += 3;
    addText(`問${index + 1}: ${question.questionText}`, 12);
    
    if (question.type === 'multiple_choice' && question.choices) {
      question.choices.forEach((choice, choiceIndex) => {
        addText(`  ${String.fromCharCode(65 + choiceIndex)}. ${choice.text}`, 11);
      });
    }

    if (options.includeAnswers) {
      addText(`【正答】 ${question.correctAnswer}`, 11);
      if (question.explanation) {
        addText(`【解説】 ${question.explanation}`, 11);
      }
    }
    yPosition += 3;
  });

  doc.save(`${problem.title}.pdf`);
};

export const exportToWord = async (
  problem: Problem,
  options: ExportOptions
): Promise<void> => {
  const children: Paragraph[] = [];

  children.push(
    new Paragraph({
      text: problem.title,
      heading: HeadingLevel.HEADING_1
    })
  );

  children.push(
    new Paragraph({
      text: '【原文】',
      heading: HeadingLevel.HEADING_2
    })
  );

  const originalLines = problem.kanbunText.originalText.split('\n');
  originalLines.forEach((line, index) => {
    const lineText = options.includeLineNumbers ? `${index + 1}. ${line}` : line;
    children.push(new Paragraph({ text: lineText }));
  });

  children.push(
    new Paragraph({
      text: '【書き下し文】',
      heading: HeadingLevel.HEADING_2
    })
  );

  const kakikudashiLines = problem.kanbunText.kakikudashi.split('\n');
  kakikudashiLines.forEach(line => {
    children.push(new Paragraph({ text: line }));
  });

  children.push(
    new Paragraph({
      text: '【現代語訳】',
      heading: HeadingLevel.HEADING_2
    })
  );

  const translationLines = problem.kanbunText.modernTranslation.split('\n');
  translationLines.forEach(line => {
    children.push(new Paragraph({ text: line }));
  });

  children.push(
    new Paragraph({
      text: '【問題】',
      heading: HeadingLevel.HEADING_2
    })
  );

  problem.questions.forEach((question, index) => {
    children.push(
      new Paragraph({
        text: `問${index + 1}: ${question.questionText}`,
        spacing: { before: 200, after: 100 }
      })
    );

    if (question.type === 'multiple_choice' && question.choices) {
      question.choices.forEach((choice, choiceIndex) => {
        children.push(
          new Paragraph({
            text: `  ${String.fromCharCode(65 + choiceIndex)}. ${choice.text}`
          })
        );
      });
    }

    if (options.includeAnswers) {
      children.push(
        new Paragraph({
          text: `【正答】 ${question.correctAnswer}`,
          spacing: { before: 100 }
        })
      );
      if (question.explanation) {
        children.push(
          new Paragraph({
            text: `【解説】 ${question.explanation}`
          })
        );
      }
    }
  });

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: children
      }
    ]
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${problem.title}.docx`);
};

export const exportToText = (problem: Problem, options: ExportOptions): void => {
  let text = '';

  text += `${problem.title}\n`;
  text += '='.repeat(problem.title.length) + '\n\n';

  text += '【原文】\n';
  const originalLines = problem.kanbunText.originalText.split('\n');
  originalLines.forEach((line, index) => {
    const lineText = options.includeLineNumbers ? `${index + 1}. ${line}` : line;
    text += lineText + '\n';
  });

  text += '\n【書き下し文】\n';
  text += problem.kanbunText.kakikudashi + '\n';

  text += '\n【現代語訳】\n';
  text += problem.kanbunText.modernTranslation + '\n';

  text += '\n【問題】\n';
  problem.questions.forEach((question, index) => {
    text += `\n問${index + 1}: ${question.questionText}\n`;
    
    if (question.type === 'multiple_choice' && question.choices) {
      question.choices.forEach((choice, choiceIndex) => {
        text += `  ${String.fromCharCode(65 + choiceIndex)}. ${choice.text}\n`;
      });
    }

    if (options.includeAnswers) {
      text += `【正答】 ${question.correctAnswer}\n`;
      if (question.explanation) {
        text += `【解説】 ${question.explanation}\n`;
      }
    }
  });

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  saveAs(blob, `${problem.title}.txt`);
};

export const exportToJSON = (project: Project): void => {
  const jsonString = JSON.stringify(project, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  saveAs(blob, `${project.name}.json`);
};

export const exportProblem = async (
  problem: Problem,
  options: ExportOptions
): Promise<void> => {
  switch (options.format) {
    case 'pdf':
      await exportToPDF(problem, options);
      break;
    case 'docx':
      await exportToWord(problem, options);
      break;
    case 'text':
      exportToText(problem, options);
      break;
    case 'json':
      const jsonString = JSON.stringify(problem, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      saveAs(blob, `${problem.title}.json`);
      break;
  }
};
