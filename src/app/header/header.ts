import { Component, inject } from '@angular/core';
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
})

export class Header {
  language = inject(Language);
  nav: NavigationInterface[] = NavigationContent;
  profile: ProfileInterface = ProfileContent;
}
