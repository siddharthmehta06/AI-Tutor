import React from 'react';
import katex from 'katex';
import { FunctionSquare } from 'lucide-react';

export function FormulaCard({ formula, title = "Important Formula" }) {
  const renderFormulaHtml = (formulaStr) => {
    try {
      return { __html: katex.renderToString(formulaStr, { displayMode: true, throwOnError: false }) };
    } catch {
      return { __html: formulaStr };
    }
  };

  return (
    <div className="formula-card">
      <div className="formula-card-header">
        <FunctionSquare size={16} />
        <span>{title}</span>
      </div>
      <div dangerouslySetInnerHTML={renderFormulaHtml(formula)} style={{ overflowX: 'auto' }} />
    </div>
  );
}
