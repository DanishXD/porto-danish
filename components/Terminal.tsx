'use client';

import { FormEvent, KeyboardEvent, useRef, useState } from 'react';
import { about, profile, projects, stack } from '@/lib/data';

type Entry = { command: string; output: string[] };

const HELP = [
  'help                 list available commands',
  'whoami               print operator profile',
  'ls [projects/]       list workspace files',
  'cat about.txt        read profile notes',
  'cat stack.txt        print system capabilities',
  'cat projects/<slug>.md',
  'clear                clear terminal output',
];

function runCommand(rawCommand: string): string[] {
  const command = rawCommand.trim().replace(/\s+/g, ' ');
  if (!command) return [];
  if (command === 'help') return HELP;
  if (command === 'whoami') return [profile.name, profile.role, profile.tagline];
  if (command === 'pwd') return ['/home/danish/workspace'];
  if (command === 'ls') return ['projects/  about.txt  stack.txt  contact.sh'];
  if (command === 'ls projects' || command === 'ls projects/') {
    return projects.map((project) => `${project.slug}.md`);
  }
  if (command === 'cat about.txt') return about.paragraphs;
  if (command === 'cat stack.txt') {
    return stack.map((group) => `${group.category.padEnd(18, ' ')} ${group.items.join(', ')}`);
  }
  if (command === 'barca') {
    window.dispatchEvent(new CustomEvent('portfolio:barca'));
    return ['loyalty check passed.'];
  }
  const projectMatch = command.match(/^cat projects\/(.+?)(?:\.md)?$/);
  if (projectMatch) {
    const project = projects.find((item) => item.slug === projectMatch[1]);
    if (!project) return [`cat: projects/${projectMatch[1]}.md: No such file`];
    return [
      `# ${project.title}`,
      project.tagline,
      '',
      project.description,
      '',
      `stack: ${project.tags.join(', ')}`,
      `state: ${project.status}`,
    ];
  }
  return [`command not found: ${command}`, "type 'help' for available commands"];
}

export function Terminal() {
  const [value, setValue] = useState('');
  const [entries, setEntries] = useState<Entry[]>([
    { command: 'whoami', output: [profile.role, "Type 'help' to inspect this workspace."] },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const outputRef = useRef<HTMLDivElement>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    const command = value.trim();
    if (!command) return;
    if (command === 'clear') {
      setEntries([]);
    } else {
      setEntries((current) => [...current, { command, output: runCommand(command) }]);
    }
    const nextHistory = [...history, command];
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length);
    setValue('');
    requestAnimationFrame(() => {
      if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
    });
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
        <span>tty1 / interactive</span>
        <span className="text-success">● ready</span>
      </div>
      <div
        ref={outputRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        className="terminal-scrollbar min-h-0 flex-1 overflow-y-auto p-4 font-mono text-xs leading-6 sm:p-5 sm:text-[13px]"
      >
        {entries.map((entry, entryIndex) => (
          <div key={`${entry.command}-${entryIndex}`} className="mb-4 last:mb-0">
            <p className="break-words text-fg"><span className="text-accent">danish@ipb</span><span className="text-fg-muted">:</span><span className="text-accent-2">~/workspace</span>$ {entry.command}</p>
            {entry.output.map((line, lineIndex) => (
              <p key={lineIndex} className={`whitespace-pre-wrap break-words ${line.startsWith('command not found') || line.startsWith('cat:') ? 'text-accent-2' : 'text-fg-muted'}`}>
                {line || '\u00a0'}
              </p>
            ))}
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center border-t border-line px-4 py-3 font-mono text-xs sm:px-5 sm:text-[13px]">
        <label htmlFor="terminal-input" className="shrink-0">
          <span className="text-accent">danish@ipb</span><span className="text-fg-muted">:</span><span className="text-accent-2">~</span>$<span className="sr-only"> Enter a terminal command</span>
        </label>
        <input
          id="terminal-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleHistory}
          autoComplete="off"
          spellCheck={false}
          className="ml-2 min-w-0 flex-1 border-0 bg-transparent text-fg caret-accent outline-none focus:outline-none"
          aria-describedby="terminal-hint"
        />
        <span id="terminal-hint" className="hidden text-[10px] text-fg-muted sm:block">enter ↵</span>
      </form>
    </div>
  );
}
