import { Component, inject } from '@angular/core';
import { Language } from '../../services/language';
import { Timeline, TimelineContent, TimelineEntry } from './part4-content';

@Component({
  imports: [],
  selector: 'app-part4-timeline',
  styleUrl: './part4-timeline.css',
  templateUrl: './part4-timeline.html',
})
export class Part4Timeline {
  protected lang = inject(Language).lang;
  protected readonly content: TimelineContent = Timeline;

  protected readonly currentYear = new Date().getFullYear();
  protected readonly currentMonth = new Date().getMonth() + 1; // the +1 accounts for the fact that getMonth() returns 0-11

  protected readonly years = this.yearsToShow();

  protected gridColumn(entry: TimelineEntry): string {
    const newestColumn = this.monthColumn(
      entry.endYear ?? this.currentYear,
      entry.endMonth ?? this.currentMonth,
    );
    const oldestColumn = this.monthColumn(entry.startYear, entry.startMonth);

    return `${newestColumn} / ${oldestColumn + 1}`; // the +1 accounts for the end column; it'd otherwise be excluded.
  }

  // Newest first: the current month is column 1 (the + 1 is because CSS grid columns start at 1)
  private monthColumn(year: number, month: number): number {
    const yearsAgo = this.currentYear - year;
    return yearsAgo * 12 + (this.currentMonth - month + 1);
  }

  private yearsToShow(): number[] {
    const entries = this.content.tracks.flatMap((track) => track.entries);
    const oldestYear = Math.min(...entries.map((entry) => entry.startYear));

    const years = [];
    for (let year = this.currentYear; year >= oldestYear; year--) {
      years.push(year);
    }
    return years;
  }
}
