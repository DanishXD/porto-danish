import type { Achievement, Profile, Project, StackCategory } from './data';
import type { Dictionary } from './i18n/en';

export type TerminalOutputLine = { text: string; error?: boolean };

export type TerminalContent = {
  profile: Profile;
  projects: Project[];
  about: { paragraphs: string[] };
  stack: StackCategory[];
  achievements: Achievement[];
};

const HELP_WIDTH = 24;

/**
 * Pure command interpreter for the hero terminal. Kept outside the component
 * so its command surface can be unit-tested without a DOM.
 */
export function runCommand(
  rawCommand: string,
  t: Dictionary,
  content: TerminalContent,
): TerminalOutputLine[] {
  const command = rawCommand.trim().replace(/\s+/g, ' ');
  if (!command) return [];
  if (command === 'help') {
    return t.terminal.help.map(({ command: name, description }) => ({
      text: description ? `${name.padEnd(HELP_WIDTH)} ${description}` : name,
    }));
  }
  if (command === 'whoami') {
    return [
      { text: content.profile.name },
      { text: content.profile.role },
      { text: content.profile.tagline },
    ];
  }
  if (command === 'pwd') return [{ text: t.terminal.pwd }];
  if (command === 'ls') return [{ text: t.terminal.ls }];
  if (command === 'ls projects' || command === 'ls projects/') {
    return content.projects.map((project) => ({ text: `${project.slug}.md` }));
  }
  if (command === 'cat about.txt') return content.about.paragraphs.map((text) => ({ text }));
  if (command === 'cat stack.txt') {
    return content.stack.map((group) => ({
      text: `${group.category.padEnd(18, ' ')} ${group.items.join(', ')}`,
    }));
  }
  if (command === 'cat achievements.log') {
    return content.achievements.map((achievement) => ({
      text: `${achievement.year}  ${achievement.result.padEnd(14, ' ')} ${achievement.title} — ${achievement.event}`,
    }));
  }
  if (command === 'barca') {
    return [{ text: t.terminal.barca }];
  }
  const projectMatch = command.match(/^cat projects\/(.+?)(?:\.md)?$/);
  if (projectMatch) {
    const project = content.projects.find((item) => item.slug === projectMatch[1]);
    if (!project) {
      return [
        { text: `cat: projects/${projectMatch[1]}.md: ${t.terminal.noSuchFile}`, error: true },
      ];
    }
    return [
      { text: `# ${project.title}` },
      { text: project.tagline },
      { text: '' },
      { text: project.description },
      { text: '' },
      { text: `${t.terminal.stackLabel}: ${project.tags.join(', ')}` },
      { text: `${t.terminal.stateLabel}: ${project.status}` },
    ];
  }
  return [
    { text: `${t.terminal.commandNotFound}: ${command}`, error: true },
    { text: t.terminal.typeHelp },
  ];
}
