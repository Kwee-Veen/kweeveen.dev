import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { CommonModule } from '@angular/common';
import { Part1Summary } from './sections/part1-summary/part1-summary';
import { Part2Skills } from './sections/part2-skills/part2-skills';
import { Part3Projects } from './sections/part3-projects/part3-projects';
import { Part4Timeline } from './sections/part4-timeline/part4-timeline';
import { Part5Experience } from './sections/part5-experience/part5-experience';
import { Part6Education } from './sections/part6-education/part6-education';
import { Part7Contact } from './sections/part7-contact/part7-contact';

@Component({
  imports: [
    CommonModule,
    Header, 
    Footer, 
    Part1Summary,
    Part2Skills,
    Part3Projects,
    Part4Timeline,
    Part5Experience,
    Part6Education,
    Part7Contact,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('devLandingPage');
}
