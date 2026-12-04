import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import { Language } from '../services/language';

@Component({
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatButtonToggleModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected lang = inject(Language).lang;

  constructor() {
    console.log(this.lang());
  }

  public onLanguageChange(): void {
    console.log(this.lang());
  }
}
