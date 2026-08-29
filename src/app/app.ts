import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Part1About } from './sections/part1-about/part1-about';
import { Part2Summary } from './sections/part2-summary/part2-summary';
import { Part3Skills } from './sections/part3-skills/part3-skills';
import { Part4Projects } from './sections/part4-projects/part4-projects';
import { Part5Experience } from './sections/part5-experience/part5-experience';
import { Part6Education } from './sections/part6-education/part6-education';
import { Part7Contact } from './sections/part7-contact/part7-contact';
import { CommonModule } from '@angular/common';

@Component({
  imports: [
    CommonModule,
    Header, 
    Footer, 
    Part1About,
    Part2Summary,
    Part3Skills,
    Part4Projects,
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
