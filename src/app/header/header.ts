import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import { Language } from '../services/language';
import { NavigationContent } from './header-content';

@Component({
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatButtonToggleModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
  
  // The below allows setting properties / events at the host level, useful for stuff like scroll events and dynamic classes
  host: {
    '[class.header--hidden]': 'hidden()',
    '(window:scroll)': 'onScroll()',
  },

})
export class Header {
  language = inject(Language);
  nav = NavigationContent;

  protected hidden = signal(false);
  private lastY = 0;

  // Hide the header when scrolling down, re-show it when scrolling up
  onScroll() {
    const y = window.scrollY;

    // ignore scroll changes smaller than 10 pixels to smooth things out
    if (Math.abs(y - this.lastY) < 10) { 
      return;
    }

    this.hidden.set(y > this.lastY && y > 64);
    this.lastY = y;
  }
}
