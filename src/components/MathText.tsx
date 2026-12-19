import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderFormattedMathHtml(text: string): string {
  if (!text) return '';

  const tokens: string[] = [];
  const pushToken = (html: string) => {
    const idx = tokens.length;
    tokens.push(html);
    return `\uE000TOK_${idx}\uE001`;
  };

  // 1. Protect escaped literal dollar signs \$ BEFORE parsing math delimiters
  const step1 = text.replace(/\\\$/g, () => pushToken('$'));

  // 2. Extract $$...$$ (display) and $...$ (inline) KaTeX expressions
  const step2 = step1.replace(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g, (match) => {
    const isDisplay = match.startsWith('$$') && match.endsWith('$$') && match.length >= 4;
    const expr = isDisplay ? match.slice(2, -2).trim() : match.slice(1, -1).trim();
    let rendered = '';
    try {
      rendered = katex.renderToString(expr, {
        displayMode: isDisplay,
        throwOnError: false,
        strict: false,
      });
    } catch {
      rendered = escapeHtml(match);
    }
    const wrapped = isDisplay
      ? `<span class="block my-2 overflow-x-auto py-1">${rendered}</span>`
      : `<span class="inline-block align-baseline">${rendered}</span>`;
    return pushToken(wrapped);
  });

  // 3. Inline code `...`
  const step3 = step2.replace(/`([^`\n]+)`/g, (_, code: string) =>
    pushToken(
      `<code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 font-mono text-[0.9em]">${escapeHtml(code)}</code>`
    )
  );

  // 4. Escape remaining plain text, then convert **bold** and newlines
  let html = escapeHtml(step3);
  html = html.replace(
    /\*\*([^\n*]+(?:\*(?!\*)[^\n*]*)*)\*\*/g,
    '<strong class="font-semibold">$1</strong>'
  );
  html = html.replace(/\r?\n/g, '<br />');

  // 5. Restore tokens
  html = html.replace(/\uE000TOK_(\d+)\uE001/g, (_, idxStr: string) => tokens[Number(idxStr)] ?? '');

  return html;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const html = useMemo(() => renderFormattedMathHtml(text), [text]);
  return (
    <span
      className={`leading-relaxed break-words ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default MathText;
