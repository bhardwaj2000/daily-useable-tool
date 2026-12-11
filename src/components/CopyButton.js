import React from 'react';
import { useToast } from './ToastContext';

const CopyButton = ({ text, className = '' }) => {
  const { addToast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      addToast('Copied to clipboard!', 'success');
    } catch {
      addToast('Failed to copy', 'error');
    }
  };

  return (
    <button className={`copy-btn ${className}`} onClick={handleCopy}>
      📋 Copy
    </button>
  );
};

export default CopyButton;
