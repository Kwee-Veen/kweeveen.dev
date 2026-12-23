import { Component, inject } from '@angular/core';
import { Language } from '../../services/language';
import { Experience, ExperienceContent, Job } from './part5-content';

@Component({
  imports: [],
  selector: 'app-part5-experience',
  styleUrl: './part5-experience.css',
  templateUrl: './part5-experience.html',
})
export class Part5Experience {
  protected lang = inject(Language).lang;
  protected readonly content: ExperienceContent = Experience;

  protected dates(job: Job): string {
    const locale = this.lang() === 'ja' ? 'ja-JP' : 'en-US';
    const monthYear = (year: number, month: number) =>
      new Date(year, month - 1).toLocaleDateString(locale, { year: 'numeric', month: 'short' });

    const end = job.endYear && job.endMonth
      ? monthYear(job.endYear, job.endMonth)
      : this.content.present[this.lang()];

    return `${monthYear(job.startYear, job.startMonth)} – ${end}`;
  }
}
