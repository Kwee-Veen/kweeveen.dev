import { Component, inject } from '@angular/core';
import { Skills, SkillsContent } from './part2-content';
import { Language } from '../../services/language';
import { SKILLS_MAX_YEARS } from '../../app.config';

@Component({
  imports: [],
  selector: 'app-part2-skills',
  styleUrl: './part2-skills.css',
  templateUrl: './part2-skills.html',
})
export class Part2Skills {
  protected lang = inject(Language).lang;
  protected readonly content: SkillsContent = Skills;
  protected readonly maxYears = SKILLS_MAX_YEARS;
}
