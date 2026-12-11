import React from 'react';
import TOOLS from '../utils/toolsData';

const getToolComponent = (toolId) => {
  switch (toolId) {
    case 'password-generator': return { Component: () => import('../tools/PasswordGenerator'), title: 'Password Generator' };
    case 'json-formatter': return { Component: () => import('../tools/JSONFormatter'), title: 'JSON Formatter' };
    case 'url-shortener': return { Component: () => import('../tools/URLShortener'), title: 'URL Shortener' };
    case 'todo-list': return { Component: () => import('../tools/TodoList'), title: 'To-Do List' };
    case 'notes-app': return { Component: () => import('../tools/NotesApp'), title: 'Notes App' };
    case 'unit-converter': return { Component: () => import('../tools/UnitConverter'), title: 'Unit Converter' };
    case 'age-calculator': return { Component: () => import('../tools/AgeCalculator'), title: 'Age Calculator' };
    case 'emi-calculator': return { Component: () => import('../tools/EMICalculator'), title: 'EMI Calculator' };
    case 'qr-code-generator': return { Component: () => import('../tools/QRCodeGenerator'), title: 'QR Code Generator' };
    case 'markdown-previewer': return { Component: () => import('../tools/MarkdownPreviewer'), title: 'Markdown Previewer' };
    case 'color-picker': return { Component: () => import('../tools/ColorPicker'), title: 'Color Picker' };
    case 'base64-codec': return { Component: () => import('../tools/Base64Codec'), title: 'Base64 Encoder/Decoder' };
    case 'text-case-converter': return { Component: () => import('../tools/TextCaseConverter'), title: 'Text Case Converter' };
    case 'regex-tester': return { Component: () => import('../tools/RegexTester'), title: 'Regex Tester' };
    case 'stopwatch-timer': return { Component: () => import('../tools/StopwatchTimer'), title: 'Stopwatch & Timer' };
    case 'random-number-generator': return { Component: () => import('../tools/RandomNumberGenerator'), title: 'Random Number Generator' };
    case 'file-size-converter': return { Component: () => import('../tools/FileSizeConverter'), title: 'File Size Converter' };
    case 'image-base64': return { Component: () => import('../tools/ImageBase64'), title: 'Image to Base64' };
    case 'uuid-generator': return { Component: () => import('../tools/UUIDGenerator'), title: 'UUID Generator' };
    case 'word-char-counter': return { Component: () => import('../tools/WordCharCounter'), title: 'Word & Character Counter' };
    default: return null;
  }
};

const ToolView = ({ toolId, onBack }) => {
  const toolInfo = TOOLS.find((t) => t.id === toolId);
  const toolConfig = getToolComponent(toolId);

  if (!toolConfig || !toolInfo) {
    return (
      <main className="main-content">
        <div className="tool-view">
          <button className="back-btn" onClick={onBack}>
            ← Back to Tools
          </button>
          <p>Tool not found</p>
        </div>
      </main>
    );
  }

  const LazyComponent = React.lazy(toolConfig.Component);

  return (
    <main className="main-content">
      <div className="tool-container">
        <button className="back-btn" onClick={onBack}>
          ← Back to Tools
        </button>
        <React.Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>}>
          <LazyComponent />
        </React.Suspense>
      </div>
    </main>
  );
};

export default ToolView;
