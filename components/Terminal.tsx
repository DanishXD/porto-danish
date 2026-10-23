'use client';

import { FormEvent, KeyboardEvent, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { runCommand } from '@/lib/terminal';

type Entry = { command: string };

export function Terminal() {
  const { t, content } = useI18n();
  const [value, setValue] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [showIntro, setShowIntro] = useState(true);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const outputRef = useRef<HTMLDivElement>(null);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
    });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const command = value.trim();
    if (!command) return;

    if (command === 'clear') {
      setEntries([]);
      setShowIntro(false);
    } else {
      if (command === 'barca') window.dispatchEvent(new CustomEvent('portfolio:barca'));
      setEntries((current) => [...current, { command }]);
    }

    const nextHistory = [...history, command];
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length);
    setValue('');
    scrollToBottom();
  }

  function handleHistory(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    if (event.key === 'ArrowUp' && history.length) {
      const next = Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setValue(history[next]);
    }
    if (event.key === 'ArrowDown') {
      const next = Math.min(history.length, historyIndex + 1);
      setHistoryIndex(next);
      setValue(next === history.length ? '' : history[next]);
    }
  }

  return (
    <div className="pane flex min-h-[360px] flex-col md:min-h-[460px]">
      <div className="pane-bar">
        <span>{t.terminal.barLeft}</span>
        <span className="text-success">{t.terminal.barRight}</span>
      </div>
      <div
        ref={outputRef}
        role="log"
        aria-live="polite"
        aria-label={t.terminal.outputLabel}
        className="terminal-scrollbar min-h-0 flex-1 overflow-y-auto p-4 font-mono text-xs leading-6 sm:p-5 sm:text-[13px]"
      >
        {showIntro && (
          <div className="mb-4 last:mb-0">
            <p className="break-words text-fg"><span className="text-accent">danish@ipb</span><span className="text-fg-muted">:</span><span className="text-accent-2">~/workspace</span>$ whoami</p>
            <p className="whitespace-pre-wrap break-words text-fg-muted">{content.profile.role}</p>
            <p className="whitespace-pre-wrap break-words text-fg-muted">{t.terminal.introHint}</p>
          </div>
        )}
        {entries.map((entry, entryIndex) => {
          const output = runCommand(entry.command, t, content);
          return (
            <div key={`${entry.command}-${entryIndex}`} className="mb-4 last:mb-0">
              <p className="break-words text-fg"><span className="text-accent">danish@ipb</span><span className="text-fg-muted">:</span><span className="text-accent-2">~/workspace</span>$ {entry.command}</p>
              {output.map((line, lineIndex) => (
                <p key={lineIndex} className={`whitespace-pre-wrap break-words ${line.error ? 'text-accent-2' : 'text-fg-muted'}`}>
                  {line.text || '\u00a0'}
                </p>
              ))}
            </div>
          );
        })}
      </div>
      <form onSubmit={submit} className="flex items-center border-t border-line px-4 py-3 font-mono text-xs sm:px-5 sm:text-[13px]">
        <label htmlFor="terminal-input" className="shrink-0">
          <span className="text-accent">danish@ipb</span><span className="text-fg-muted">:</span><span className="text-accent-2">~</span>$<span className="sr-only"> {t.terminal.inputHint}</span>
        </label>
        <input
          id="terminal-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleHistory}
          autoComplete="off"
          spellCheck={false}
          className="ml-2 min-w-0 flex-1 border-0 bg-transparent text-fg caret-accent focus-visible:outline-offset-[-2px]"
          aria-describedby="terminal-hint"
        />
        <span id="terminal-hint" className="hidden text-[11px] text-fg-muted sm:block">{t.terminal.enterHint}</span>
      </form>
    </div>
  );
}
