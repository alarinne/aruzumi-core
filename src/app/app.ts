import { Component, signal } from '@angular/core';
import { NAME_BANNER } from './ascii/name-banner';
import { CRESCENT } from './ascii/crescent';
import { COMMAND_LIST } from './terminal/command-list';
import { WHOAMI_TEXT} from './terminal/profile';
import { WORK_EXPERIENCE } from './terminal/experience';
import { EDUCATION } from './terminal/education';
import { CERTIFICATES } from './terminal/certificates';
import { HARD_SKILLS, SOFT_SKILLS} from './terminal/skills';
import { PROFILE_LINKS } from './terminal/links';
import { PROJECTS} from './terminal/projects';
import { FAVORITES } from './terminal/favorites';

interface TerminalEntry{
  command: string;
  output: string;
}

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('aruzumi-core');
  readonly nameBanner = NAME_BANNER;
  readonly crescent = CRESCENT;
  readonly history = signal<TerminalEntry[]>([]);
  readonly commands = COMMAND_LIST;
  readonly workExperience = WORK_EXPERIENCE;
  readonly education = EDUCATION;
  readonly certificates = CERTIFICATES;
  readonly hardSkills = HARD_SKILLS;
  readonly softSkills = SOFT_SKILLS;
  readonly profileLinks = PROFILE_LINKS;
  readonly projects = PROJECTS;
  readonly favorites = FAVORITES;

  executeCommand(input: HTMLInputElement): void {
    const command = input.value.trim();

    if (!command) {
      return;
    }

    let output: string;

    switch (command) {
      case 'help':
        output = '';
        break;

      case 'whoami':
        output = WHOAMI_TEXT;
        break;

      case 'work':
      case 'experience':
        output = '';
        break;

      case 'education':
        output = '';
        break;

      case 'certificates':
          output = '';
          break;

      case 'hard skills':
        output = '';
        break;

      case 'soft skills':
        output = '';
        break;

      case 'links':
        output = '';
        break;

      case 'projects':
        output = '';
        break;

      case 'favorites':
        output = '';
        break;

      default:
        output = `Command not found: ${command}. Type help.`;
    }

    this.history.update(entries => [...entries, { command, output }]);

    input.value = '';

    this.scrollToInput(input);
  }

  scrollToInput(input: HTMLInputElement): void {
    requestAnimationFrame(() => {
      input.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'auto',
      });
    });
  }
}
