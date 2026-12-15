import { Component, inject } from '@angular/core';
import { Language } from '../../services/language';
import { Education, EducationContent } from './part6-content';

@Component({
  imports: [],
  selector: 'app-part6-education',
  styleUrl: './part6-education.css',
  templateUrl: './part6-education.html',
})
export class Part6Education {
  protected lang = inject(Language).lang;
  protected readonly content: EducationContent = Education;
}
