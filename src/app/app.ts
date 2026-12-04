import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { CommonModule } from '@angular/common';
import { Part1Summary } from './sections/part1-summary/part1-summary';
import { Part2Skills } from './sections/part2-skills/part2-skills';
import { Part3Projects } from './sections/part3-projects/part3-projects';
import { Part4Experience } from './sections/part4-experience/part4-experience';
import { Part5Education } from './sections/part5-education/part5-education';
import { Part6Contact } from './sections/part6-contact/part6-contact';

@Component({
  imports: [
    CommonModule,
    Header, 
    Footer, 
    Part1Summary,
    Part2Skills,
    Part3Projects,
    Part4Experience,
    Part5Education,
    Part6Contact,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('devLandingPage');
}
