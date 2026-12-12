import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import { Language } from '../services/language';
import { NavigationContent, NavigationInterface } from './header-content';
import { ProfileContent, ProfileInterface } from './../profile-content';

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
  nav: NavigationInterface[] = NavigationContent;
  profile: ProfileInterface = ProfileContent;

  protected hidden = signal(false);
  private lastY = 0;

  // Hide the header when scrolling down, re-show it when scrolling up
  onScroll() {
    const y = window.scrollY;

    // ignore scroll changes smaller than 5 pixels to smooth things out
    if (Math.abs(y - this.lastY) < 5) { 
      return;
    }

    this.hidden.set(y > this.lastY && y > 64);
    this.lastY = y;
  }
}
