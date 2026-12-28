import React, { useState } from 'react';
import katex from 'katex';
import { ECONOMETRICS_KEYWORDS } from '../../data/keywords';

const MATH_TOKEN_REGEX = /(\$\$[\s\S]+?\$\$|\\\([\s\S]+?\\\))/g;

function renderKatexHtml(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex.trim(), {
    displayMode,
    throwOnError: false,
  });
}

function isPipeTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|') || !trimmed.includes('-')) return false;
  const cells = splitPipeCells(trimmed);
  return cells.length >= 2 && cells.every((c) => /^:?-{2,}:?$/.test(c.trim()));
}

function isPipeTableRow(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|')) return false;
  // Require leading/trailing pipe or at least 2 pipes to avoid false positives on math |x|
  const pipeCount = (trimmed.match(/\|/g) || []).length;
  return (trimmed.startsWith('|') && trimmed.endsWith('|')) || pipeCount >= 2;
}

function splitPipeCells(line: string): string[] {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  // Do not split pipes inside \(...\) or $$...$$
  const cells: string[] = [];
  let buf = '';
  let inInlineMath = false;
  let inDisplayMath = false;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && s[i + 1] === '(') {
      inInlineMath = true;
      buf += '\\(';
      i++;
      continue;
    }
    if (s[i] === '\\' && s[i + 1] === ')') {
      inInlineMath = false;
      buf += '\\)';
      i++;
      continue;
    }
    if (s[i] === '$' && s[i + 1] === '$') {
      inDisplayMath = !inDisplayMath;
      buf += '$$';
      i++;
      continue;
    }
    if (s[i] === '|' && !inInlineMath && !inDisplayMath) {
      cells.push(buf.trim());
      buf = '';
      continue;
    }
    buf += s[i];
  }
  cells.push(buf.trim());
  return cells;
}

function parseAlignments(sepLine: string): ('left' | 'center' | 'right')[] {
  return splitPipeCells(sepLine).map((cell) => {
    const t = cell.trim();
    if (t.startsWith(':') && t.endsWith(':')) return 'center';
    if (t.endsWith(':')) return 'right';
    return 'left';
  });
}

function renderBoldSegments(plain: string, keyPrefix: string): React.ReactNode {
  if (!plain.includes('**')) return plain;
  const parts = plain.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${i}`} className="font-semibold text-slate-900 dark:text-slate-100">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${i}`}>{seg}</React.Fragment>;
  });
}

export const MathText: React.FC<{ text: string; className?: string }> = ({
  text,
  className,
}) => {
  if (!text) return null;
  const lines = text.split('\n');
  return (
    <span className={className}>
      {lines.map((line, lIdx) => {
        const trimmed = line.trim();
        const blockMatch = trimmed.match(/^\$\$([^$]+)\$\$$/);
        if (blockMatch) {
          return (
            <span
              key={lIdx}
              className="block my-1.5 overflow-x-auto max-w-full"
              dangerouslySetInnerHTML={{ __html: renderKatexHtml(blockMatch[1], true) }}
            />
          );
        }
        const tokens = line.split(MATH_TOKEN_REGEX);
        return (
          <React.Fragment key={lIdx}>
            {lIdx > 0 && <br />}
            {tokens.map((tok, tIdx) => {
              if (tok.startsWith('$$') && tok.endsWith('$$') && tok.length > 4) {
                return (
                  <span
                    key={tIdx}
                    dangerouslySetInnerHTML={{ __html: renderKatexHtml(tok.slice(2, -2), false) }}
                  />
                );
              }
              if (tok.startsWith('\\(') && tok.endsWith('\\)') && tok.length > 4) {
                return (
                  <span
                    key={tIdx}
                    dangerouslySetInnerHTML={{ __html: renderKatexHtml(tok.slice(2, -2), false) }}
                  />
                );
              }
              return (
                <React.Fragment key={tIdx}>
                  {renderBoldSegments(tok, `${lIdx}-${tIdx}`)}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
};

interface MarkdownViewerProps {
  content: string;
  keywords?: string[];
  maskKeywords?: boolean;
  maskHeadings?: boolean;
  onToggleClozeAll?: boolean;
  stemMode?: boolean;
}

const ESCAPED_KEYWORDS = (ECONOMETRICS_KEYWORDS || [])
  .slice()
  .sort((a, b) => b.length - a.length)
  .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

const KEYWORD_REGEX = ESCAPED_KEYWORDS.length
  ? new RegExp(`(${ESCAPED_KEYWORDS.join('|')})`, 'g')
  : null;

export const MarkdownViewer: React.FC<MarkdownViewerProps> = ({
  content,
  keywords,
  maskKeywords = false,
  maskHeadings = false,
  onToggleClozeAll = false,
  stemMode = false,
}) => {
  const [revealedSet, setRevealedSet] = useState<Set<number>>(new Set());
  const [revealedHeadingSet, setRevealedHeadingSet] = useState<Set<number>>(new Set());

  const activeKeywords = React.useMemo(() => {
    if (stemMode) return [];
    if (keywords && keywords.length > 0) {
      return keywords.slice().sort((a, b) => b.length - a.length);
    }
    return ECONOMETRICS_KEYWORDS || [];
  }, [keywords, stemMode]);

  const activeRegex = React.useMemo(() => {
    if (stemMode) return null;
    if (keywords && keywords.length > 0) {
      const escaped = activeKeywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      return new RegExp(`(${escaped.join('|')})`, 'g');
    }
    return KEYWORD_REGEX;
  }, [activeKeywords, keywords, stemMode]);

  React.useEffect(() => {
    if (!maskKeywords) setRevealedSet(new Set());
  }, [maskKeywords, content]);

  React.useEffect(() => {
    setRevealedHeadingSet(new Set());
  }, [maskHeadings, content]);

  const toggleHeadingReveal = (lineIdx: number, e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    setRevealedHeadingSet((prev) => {
      const next = new Set(prev);
      if (next.has(lineIdx)) next.delete(lineIdx);
      else next.add(lineIdx);
      return next;
    });
  };

  const renderSubheading = (headingText: string, lineIdx: number) => {
    const isHidden = maskHeadings && !revealedHeadingSet.has(lineIdx);
    if (!isHidden) {
      return (
        <h4
          onClick={maskHeadings ? (e) => toggleHeadingReveal(lineIdx, e) : undefined}
          className={`font-extrabold text-[1.06em] text-emerald-600 dark:text-emerald-400 tracking-wide ${
            maskHeadings ? 'cursor-pointer' : ''
          }`}
        >
          {headingText}
        </h4>
      );
    }
    return (
      <h4 className="font-extrabold text-[1.06em] text-emerald-600 dark:text-emerald-400 tracking-wide">
        <span
          role="button"
          tabIndex={0}
          aria-label="点击显露要点标题"
          aria-pressed={false}
          onClick={(e) => toggleHeadingReveal(lineIdx, e)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleHeadingReveal(lineIdx, e);
            }
          }}
          className="inline-flex items-center justify-center relative px-2 py-0.5 rounded cursor-pointer select-none transition-transform duration-150 hover:scale-[1.01] align-baseline"
          style={{
            background:
              'repeating-linear-gradient(135deg, rgba(167, 243, 208, 0.85) 0px, rgba(167, 243, 208, 0.85) 6px, rgba(209, 250, 229, 0.9) 6px, rgba(209, 250, 229, 0.9) 12px)',
            boxShadow: 'inset 0 0 0 1px rgba(16, 185, 129, 0.35)',
          }}
        >
          <span className="opacity-0 select-none pointer-events-none">{headingText}</span>
          <span className="absolute inset-0 flex items-center justify-center text-xs text-emerald-700/80 font-bold pointer-events-none select-none tracking-widest">
            ···
          </span>
        </span>
      </h4>
    );
  };

  let globalClozeIdx = 0;

  const toggleCloze = (idx: number, e: React.SyntheticEvent) => {
    e.stopPropagation();
    setRevealedSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handleClozeKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCloze(idx, e);
    }
  };

  const renderTextSegmentWithKeywords = (
    text: string,
    isParentBold: boolean = false,
    keyPrefix: string = 'kw'
  ) => {
    if (!text) return null;
    if (!activeRegex) {
      return isParentBold ? (
        <strong className="font-semibold text-slate-900 dark:text-slate-100">{text}</strong>
      ) : (
        <span>{text}</span>
      );
    }

    const parts = text.split(activeRegex);

    return parts.map((part, pIdx) => {
      if (!part) return null;
      const isKeyword = activeKeywords.includes(part);

      if (isKeyword) {
        const clozeId = globalClozeIdx++;
        const isRevealed = !maskKeywords || onToggleClozeAll || revealedSet.has(clozeId);

        if (!isRevealed) {
          return (
            <span
              key={`${keyPrefix}-${pIdx}`}
              role="button"
              tabIndex={0}
              aria-pressed={isRevealed}
              onClick={(e) => toggleCloze(clozeId, e)}
              onKeyDown={(e) => handleClozeKeyDown(clozeId, e)}
              className="inline-flex items-center justify-center relative mx-1 px-1.5 py-0.5 rounded cursor-pointer select-none transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] align-baseline shadow-xs"
              style={{
                background:
                  'repeating-linear-gradient(135deg, rgba(254, 215, 170, 0.95) 0px, rgba(254, 215, 170, 0.95) 6px, rgba(251, 207, 232, 0.95) 6px, rgba(251, 207, 232, 0.95) 12px)',
                boxShadow:
                  '0 1px 2px rgba(244, 63, 94, 0.15), inset 0 0 0 1px rgba(244, 114, 182, 0.35)',
                borderRadius: '3px',
                verticalAlign: 'baseline',
              }}
            >
              <span className="opacity-0 select-none pointer-events-none font-bold inline-block leading-normal">
                {part}
              </span>
              <span className="absolute inset-0 flex items-center justify-center text-[10px] text-rose-400/80 font-bold pointer-events-none select-none tracking-widest">
                ···
              </span>
            </span>
          );
        }

        return (
          <strong
            key={`${keyPrefix}-${pIdx}`}
            onClick={(e) => maskKeywords && toggleCloze(clozeId, e)}
            className={`font-semibold text-rose-600 dark:text-rose-400 transition-colors ${
              maskKeywords ? 'cursor-pointer hover:opacity-75' : ''
            }`}
          >
            {part}
          </strong>
        );
      }

      if (isParentBold) {
        return (
          <strong key={`${keyPrefix}-${pIdx}`} className="font-bold text-slate-900 dark:text-slate-100">
            {part}
          </strong>
        );
      }

      return <span key={`${keyPrefix}-${pIdx}`}>{part}</span>;
    });
  };

  const renderInlineFormatted = (text: string) => {
    const tagMatch = text.match(/\t*==(\d+)==/);
    let mainText = text;
    let badgeNum: string | null = null;
    if (tagMatch) {
      mainText = text.replace(/\t*==(\d+)==/, '');
      badgeNum = tagMatch[1];
    } else {
      mainText = text.replace(/\t*==\d+==/g, '');
    }

    const mathTokens = mainText.split(MATH_TOKEN_REGEX);

    const renderPlainInlineSegment = (plainText: string, mIdx: number) => {
      const boldTokens = plainText.split(/(\*\*[^*]+\*\*)/g);

      return boldTokens.map((segment, i) => {
        if (segment.startsWith('**') && segment.endsWith('**') && segment.length >= 4) {
          const rawWord = segment.slice(2, -2);
          if (stemMode) {
            return (
              <strong key={`${mIdx}-${i}`} className="font-semibold text-slate-900 dark:text-slate-100">
                {rawWord}
              </strong>
            );
          }

          const nextSeg = boldTokens[i + 1] || '';
          const isFollowedByColon = /^[：:]/.test(nextSeg);
          const isLeadPhrase = isFollowedByColon || rawWord.endsWith('：') || rawWord.endsWith(':');

          if (isLeadPhrase) {
            return (
              <strong
                key={`${mIdx}-${i}`}
                className="font-bold text-indigo-700 dark:text-indigo-300"
              >
                {rawWord}
              </strong>
            );
          }

          const isShortTerm =
            rawWord.length <= 15 &&
            !rawWord.includes('。') &&
            !rawWord.includes('；');

          if (isShortTerm) {
            const clozeId = globalClozeIdx++;
            const isRevealed = !maskKeywords || onToggleClozeAll || revealedSet.has(clozeId);

            if (!isRevealed) {
              return (
                <span
                  key={`${mIdx}-${i}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isRevealed}
                  onClick={(e) => toggleCloze(clozeId, e)}
                  onKeyDown={(e) => handleClozeKeyDown(clozeId, e)}
                  className="inline-flex items-center justify-center relative mx-1 px-1.5 py-0.5 rounded cursor-pointer select-none transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] align-baseline shadow-xs"
                  style={{
                    background:
                      'repeating-linear-gradient(135deg, rgba(254, 215, 170, 0.95) 0px, rgba(254, 215, 170, 0.95) 6px, rgba(251, 207, 232, 0.95) 6px, rgba(251, 207, 232, 0.95) 12px)',
                    boxShadow:
                      '0 1px 2px rgba(244, 63, 94, 0.15), inset 0 0 0 1px rgba(244, 114, 182, 0.35)',
                    borderRadius: '3px',
                    verticalAlign: 'baseline',
                  }}
                >
                  <span className="opacity-0 select-none pointer-events-none font-bold inline-block leading-normal">
                    {rawWord}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] text-rose-400/80 font-bold pointer-events-none select-none tracking-widest">
                    ···
                  </span>
                </span>
              );
            }

            return (
              <strong
                key={`${mIdx}-${i}`}
                onClick={(e) => maskKeywords && toggleCloze(clozeId, e)}
                className={`font-semibold text-rose-600 dark:text-rose-400 transition-colors ${
                  maskKeywords ? 'cursor-pointer hover:opacity-75' : ''
                }`}
              >
                {rawWord}
              </strong>
            );
          }

          return (
            <React.Fragment key={`${mIdx}-${i}`}>
              {renderTextSegmentWithKeywords(rawWord, true, `bold-${mIdx}-${i}`)}
            </React.Fragment>
          );
        }

        const italicTokens = segment.split(/(\*[^*]+\*)/g);
        return (
          <React.Fragment key={`${mIdx}-${i}`}>
            {italicTokens.map((part, j) => {
              if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
                const rawItalic = part.slice(1, -1);
                return (
                  <span
                    key={j}
                    className="font-semibold text-slate-800 dark:text-slate-200"
                  >
                    {renderTextSegmentWithKeywords(rawItalic, false, `it-${mIdx}-${i}-${j}`)}
                  </span>
                );
              }
              return (
                <React.Fragment key={j}>
                  {renderTextSegmentWithKeywords(part, false, `txt-${mIdx}-${i}-${j}`)}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      });
    };

    return (
      <span className="leading-relaxed">
        {mathTokens.map((token, mIdx) => {
          if (token.startsWith('$$') && token.endsWith('$$') && token.length > 4) {
            return (
              <span
                key={`math-${mIdx}`}
                dangerouslySetInnerHTML={{ __html: renderKatexHtml(token.slice(2, -2), false) }}
              />
            );
          }
          if (token.startsWith('\\(') && token.endsWith('\\)') && token.length > 4) {
            return (
              <span
                key={`math-${mIdx}`}
                dangerouslySetInnerHTML={{ __html: renderKatexHtml(token.slice(2, -2), false) }}
              />
            );
          }
          return <React.Fragment key={`plain-${mIdx}`}>{renderPlainInlineSegment(token, mIdx)}</React.Fragment>;
        })}

        {badgeNum && (
          <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 select-none align-middle">
            共 {badgeNum} 点
          </span>
        )}
      </span>
    );
  };

  const renderThreeLineTable = (
    headerLine: string,
    sepLine: string,
    bodyLines: string[],
    tableKey: number
  ) => {
    const headers = splitPipeCells(headerLine);
    const alignments = parseAlignments(sepLine);
    const alignClass = (idx: number) => {
      const a = alignments[idx] || 'left';
      if (a === 'center') return 'text-center';
      if (a === 'right') return 'text-right';
      return 'text-left';
    };

    return (
      <div key={`tbl-${tableKey}`} className="my-3 overflow-x-auto max-w-full">
        <table className="w-full border-collapse text-[0.86em] tabular-nums border-t-2 border-b-2 border-stone-600/80 dark:border-stone-400/70">
          <thead>
            <tr className="border-b border-stone-500/70 dark:border-stone-500/70">
              {headers.map((h, hIdx) => (
                <th
                  key={hIdx}
                  className={`py-2 px-2.5 font-semibold text-stone-900 dark:text-stone-100 whitespace-nowrap ${alignClass(hIdx)}`}
                >
                  <MathText text={h} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyLines.map((rowLine, rIdx) => {
              const cells = splitPipeCells(rowLine);
              return (
                <tr
                  key={rIdx}
                  className="hover:bg-stone-200/35 dark:hover:bg-stone-800/35 transition-colors"
                >
                  {headers.map((_, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-1.5 px-2.5 text-stone-800 dark:text-stone-200 align-top ${alignClass(cIdx)}`}
                    >
                      <MathText text={cells[cIdx] ?? ''} />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  // Group lines into blocks (handling multi-line $$...$$ display math and Markdown three-line tables)
  const rawLines = content.split('\n');
  const nodes: React.ReactNode[] = [];
  let i = 0;

  while (i < rawLines.length) {
    const line = rawLines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // 1. Multi-line display formula: line starts with $$ (and doesn't close on same line)
    if (trimmed === '$$' || (trimmed.startsWith('$$') && !trimmed.endsWith('$$'))) {
      let buf = trimmed.replace(/^\$\$/, '');
      i++;
      while (i < rawLines.length) {
        const nextTrim = rawLines[i].trim();
        if (nextTrim.endsWith('$$')) {
          buf += '\n' + nextTrim.replace(/\$\$$/, '');
          i++;
          break;
        }
        buf += '\n' + rawLines[i];
        i++;
      }
      nodes.push(
        <div
          key={`dmath-${i}`}
          className="my-2 overflow-x-auto max-w-full"
          dangerouslySetInnerHTML={{ __html: renderKatexHtml(buf, true) }}
        />
      );
      continue;
    }

    // 2. Single-line block formula $$...$$
    const blockMathMatch = trimmed.match(/^\$\$([^$]+)\$\$$/);
    if (blockMathMatch) {
      nodes.push(
        <div
          key={`bmath-${i}`}
          className="my-2 overflow-x-auto max-w-full"
          dangerouslySetInnerHTML={{ __html: renderKatexHtml(blockMathMatch[1], true) }}
        />
      );
      i++;
      continue;
    }

    // 3. Markdown three-line pipe table
    if (
      i + 1 < rawLines.length &&
      isPipeTableRow(trimmed) &&
      isPipeTableSeparator(rawLines[i + 1])
    ) {
      const headerLine = trimmed;
      const sepLine = rawLines[i + 1];
      const bodyLines: string[] = [];
      i += 2;
      while (i < rawLines.length && isPipeTableRow(rawLines[i].trim())) {
        bodyLines.push(rawLines[i].trim());
        i++;
      }
      nodes.push(renderThreeLineTable(headerLine, sepLine, bodyLines, i));
      continue;
    }

    const lineIdx = i;
    i++;

    const leadingSpaces = line.search(/\S|$/);
    const isLevel2 = leadingSpaces >= 4 || line.startsWith('    -');
    const isLevel1 = (leadingSpaces >= 2 && leadingSpaces < 4) || line.startsWith('  -');
    const isLevel0 = !isLevel1 && !isLevel2;

    let cleanText = trimmed;
    if (cleanText.startsWith('- ')) {
      cleanText = cleanText.slice(2);
    }

    if (stemMode) {
      nodes.push(
        <div
          key={`stem-${lineIdx}`}
          className="text-[0.96rem] font-normal leading-[1.85] text-slate-800 dark:text-slate-200"
        >
          {renderInlineFormatted(cleanText)}
        </div>
      );
      continue;
    }

    if (/^(根据课件|根据教材|根据讲义)/.test(cleanText)) {
      const tagMatch = cleanText.match(/\t*==(\d+)==/);
      const badgeNum = tagMatch ? tagMatch[1] : null;
      const sourceDisplay = cleanText
        .replace(/\t*==\d+==/g, '')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1');
      nodes.push(
        <div
          key={lineIdx}
          className="text-[0.92em] text-slate-500 dark:text-slate-400 leading-relaxed mb-2.5"
        >
          <span>{sourceDisplay}</span>
          {badgeNum && (
            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 select-none align-middle">
              共 {badgeNum} 点
            </span>
          )}
        </div>
      );
      continue;
    }

    const hasColonWithBody = /[:：].+$/.test(cleanText);

    if (!isLevel2 && hasColonWithBody) {
      const inlineSummaryMatch = cleanText.match(
        /^([（\(][一二三四五六七八九十0-9]+[）\)][^：:]{1,30}|\d+[\.、]\s*\*\*[^*]+\*\*|\d+[\.、]\s*[^：:]{1,30}|[一二三四五六七八九十]+[、.][^：:]{1,30}|\*[^*]+\*|[^*。；\n：:]{2,25})[：:]([\s\S]+)$/
      );

      if (inlineSummaryMatch) {
        const rawHeader = inlineSummaryMatch[1]
          .replace(/[:：]$/, '')
          .replace(/\*\*([^*]+)\*\*/g, '$1')
          .replace(/\*([^*]+)\*/g, '$1')
          .replace(/^[*_]+|[*_]+$/g, '')
          .trim();
        const rawBody = inlineSummaryMatch[2].trim();
        const clauses = rawBody.split(/[；;]\s*/).map((c) => c.trim()).filter(Boolean);

        nodes.push(
          <div key={lineIdx} className="mt-3.5 mb-1 pt-0.5 first:mt-0 first:pt-0 space-y-1">
            {renderSubheading(rawHeader, lineIdx)}
            <div className="space-y-1">
              {clauses.map((clause, cIdx) => (
                <div
                  key={cIdx}
                  className="flex items-start gap-2 text-[1em] leading-relaxed pl-4 py-0.5 text-slate-800 dark:text-slate-200"
                >
                  <span className="text-slate-400 mt-1 select-none text-xs font-mono shrink-0">
                    •
                  </span>
                  <div className="flex-1 min-w-0">{renderInlineFormatted(clause)}</div>
                </div>
              ))}
            </div>
          </div>
        );
        continue;
      }
    }

    const isSubheading =
      /^[\\*]*[（\(][一二三四五六七八九十0-9]+[）\)][^。；\n]*[:：]?$/.test(cleanText) ||
      /^[\\*]*[一二三四五六七八九十]+[、.][^。；\n]*[:：]?$/.test(cleanText) ||
      (/^\*[^*]+\*[:：]?$/.test(cleanText) && !cleanText.includes('**')) ||
      (/^\*\*[^*]+\*\*[:：]?$/.test(cleanText) && cleanText.length <= 40) ||
      (/^\d+[\.、][^。；\n]{1,30}[:：]?$/.test(cleanText) && !cleanText.includes('。') && !cleanText.includes('；'));

    if (isSubheading && !hasColonWithBody) {
      const subTitle = cleanText
        .replace(/[:：]$/, '')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/^[*_]+|[*_]+$/g, '')
        .trim();
      nodes.push(
        <div key={lineIdx} className="mt-4 mb-1 pt-1 first:mt-0 first:pt-0">
          {renderSubheading(subTitle, lineIdx)}
        </div>
      );
      continue;
    }

    if (isLevel0) {
      nodes.push(
        <div
          key={lineIdx}
          className="text-[1.02em] font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-2.5"
        >
          {renderInlineFormatted(cleanText)}
        </div>
      );
      continue;
    }

    nodes.push(
      <div
        key={lineIdx}
        className={`flex items-start gap-2 text-[1em] leading-relaxed ${
          isLevel2 ? 'pl-4 py-0.5 text-slate-700 dark:text-slate-300' : 'pl-1 py-0.5 text-slate-800 dark:text-slate-200'
        }`}
      >
        <span className="text-slate-400 mt-1 select-none text-xs font-mono shrink-0">
          •
        </span>
        <div className="flex-1 min-w-0">{renderInlineFormatted(cleanText)}</div>
      </div>
    );
  }

  return (
    <div className={stemMode ? 'space-y-1.5 text-slate-800 dark:text-slate-200' : 'space-y-2 text-slate-700 dark:text-slate-300'}>
      {nodes}
    </div>
  );
};
