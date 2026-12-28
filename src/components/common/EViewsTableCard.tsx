import React from 'react';
import { EViewsTableData } from '../../data/types';

export interface EViewsTableCardProps {
  table: EViewsTableData;
  className?: string;
}

function isBlankToken(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /^-?\d/.test(trimmed)) return false;
  if (/[_?？]/.test(trimmed) || /\(\s*_+\s*\)/.test(trimmed)) return true;
  return /^[\(\[\{]?\s*[a-zA-Z]+\s*[\)\]\}]?$/.test(trimmed) && trimmed.length <= 6;
}

/**
 * 1:1 矢量还原 EViews 10 回归输出报告三段式结构：
 * 1. 顶部元数据（Dependent Variable / Method / Sample / Included observations）
 * 2. 5 列 tabular-nums 系数表（Variable / Coefficient / Std. Error / t-Statistic / Prob.）
 * 3. 底部左右双栏统计量（R-squared / Adjusted R-squared / S.E. / F-stat / DW 等）
 */
export const EViewsTableCard: React.FC<EViewsTableCardProps> = ({ table, className = '' }) => {
  const statRowCount = Math.max(table.statsLeft.length, table.statsRight.length);

  return (
    <div className={`my-3 ${className}`}>
      {table.title && (
        <div className="text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5 flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-3.5 rounded-sm bg-teal-600/80 dark:bg-teal-400/80" aria-hidden="true" />
          <span>{table.title}</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-stone-400/55 dark:border-stone-700 bg-[#fffdf8] dark:bg-[#171613] shadow-xs">
        <div className="min-w-[560px] px-3.5 py-2.5 font-mono text-[12px] leading-[1.55] text-stone-900 dark:text-stone-100 tabular-nums">
          {/* 1. Metadata block */}
          <div className="space-y-0.5 pb-2 border-b border-stone-500/70 dark:border-stone-600">
            <div>
              <span className="text-stone-600 dark:text-stone-400">Dependent Variable: </span>
              <span className="font-semibold text-stone-900 dark:text-white">{table.dependentVar}</span>
            </div>
            <div>
              <span className="text-stone-600 dark:text-stone-400">Method: </span>
              <span>{table.method || 'Least Squares'}</span>
            </div>
            {table.sample && (
              <div>
                <span className="text-stone-600 dark:text-stone-400">Sample: </span>
                <span>{table.sample}</span>
              </div>
            )}
            <div>
              <span className="text-stone-600 dark:text-stone-400">Included observations: </span>
              <span className="font-medium">{table.includedObs}</span>
            </div>
            {table.extraNote && (
              <div className="text-[11px] text-amber-800 dark:text-amber-300 pt-0.5">
                {table.extraNote}
              </div>
            )}
          </div>

          {/* 2. Coefficient table */}
          <table className="w-full border-collapse my-1">
            <thead>
              <tr className="border-b border-stone-500/70 dark:border-stone-600 text-[11.5px]">
                <th className="py-1.5 pr-3 text-left font-semibold text-stone-800 dark:text-stone-200">
                  Variable
                </th>
                <th className="py-1.5 px-2 text-right font-semibold text-stone-800 dark:text-stone-200">
                  Coefficient
                </th>
                <th className="py-1.5 px-2 text-right font-semibold text-stone-800 dark:text-stone-200">
                  Std. Error
                </th>
                <th className="py-1.5 px-2 text-right font-semibold text-stone-800 dark:text-stone-200">
                  t-Statistic
                </th>
                <th className="py-1.5 pl-2 text-right font-semibold text-stone-800 dark:text-stone-200">
                  Prob.
                </th>
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, idx) => {
                const renderCell = (val: string, align: string, padClass: string) => {
                  const highlight = Boolean(row.highlightBlank && isBlankToken(val));
                  return (
                    <td className={`py-1 ${padClass} ${align} whitespace-nowrap`}>
                      {highlight ? (
                        <span className="inline-block px-1.5 py-0.2 rounded bg-amber-200/80 dark:bg-amber-900/60 text-amber-950 dark:text-amber-200 border border-amber-500/50 font-bold">
                          {val}
                        </span>
                      ) : (
                        val
                      )}
                    </td>
                  );
                };
                return (
                  <tr
                    key={`${row.variable}-${idx}`}
                    className="hover:bg-stone-200/35 dark:hover:bg-stone-800/40 transition-colors"
                  >
                    <td className="py-1 pr-3 text-left font-semibold text-stone-800 dark:text-stone-200 whitespace-nowrap">
                      {row.variable}
                    </td>
                    {renderCell(row.coef, 'text-right', 'px-2')}
                    {renderCell(row.stdError, 'text-right', 'px-2')}
                    {renderCell(row.tStat, 'text-right', 'px-2')}
                    {renderCell(row.prob, 'text-right', 'pl-2')}
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* 3. Summary statistics two-column footer */}
          {statRowCount > 0 && (
            <div className="pt-2 border-t border-b-2 border-stone-500/75 dark:border-stone-600 pb-1.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-0.5 text-[11.5px]">
                <div className="space-y-0.5">
                  {table.statsLeft.map(([label, val], idx) => (
                    <div key={`l-${idx}`} className="flex items-baseline justify-between gap-3">
                      <span className="text-stone-700 dark:text-stone-300 truncate">{label}</span>
                      <span className="font-medium whitespace-nowrap">{val}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-0.5">
                  {table.statsRight.map(([label, val], idx) => (
                    <div key={`r-${idx}`} className="flex items-baseline justify-between gap-3">
                      <span className="text-stone-700 dark:text-stone-300 truncate">{label}</span>
                      <span className="font-medium whitespace-nowrap">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
