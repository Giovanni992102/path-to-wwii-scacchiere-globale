import React from 'react';

/**
 * Formats inline markdown tokens (**bold**, `CODE`, *italic*) into crisp HUD elements
 * so raw backticks or asterisks never leak into headlines, dossiers, or panels.
 */
export function renderRichHistoricalText(text: string): React.ReactNode {
  if (!text) return null;
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return tokens.map((tok, idx) => {
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#f3ead3]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
      return (
        <span
          key={idx}
          className="inline-block not-italic mx-[1px] px-1 py-[0.5px] rounded-[2px] bg-[#c9a557]/14 border border-[#c9a557]/35 text-[#f0dca4] font-mono-tech text-[10px] leading-none align-baseline tracking-[0.3px]"
        >
          {tok.slice(1, -1)}
        </span>
      );
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      return (
        <em key={idx} className="italic text-[#e6dec8]">
          {tok.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{tok}</React.Fragment>;
  });
}

/**
 * Removes inline markdown delimiters (**bold**, `CODE`, *italic*) for plain-text titles,
 * native tooltips, or HTML string templates.
 */
export function stripHistoricalMarkdown(text: string): string {
  if (!text) return '';
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1');
}

/**
 * Formats inline historical markdown into safe inline HTML for Leaflet/D3 map tooltips.
 */
export function formatHistoricalHtml(text: string): string {
  if (!text) return '';
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-[#f3ead3] font-semibold">$1</strong>')
    .replace(
      /`([^`]+)`/g,
      '<span class="inline-block px-1 py-[0.5px] mx-[1px] rounded-[2px] bg-[#c9a557]/15 border border-[#c9a557]/35 text-[#f0dca4] font-mono-tech text-[9.5px] leading-none">$1</span>'
    )
    .replace(/\*([^*]+)\*/g, '<em class="italic text-[#e6dec8]">$1</em>');
}
