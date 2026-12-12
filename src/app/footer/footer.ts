import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ProfileContent, ProfileInterface } from './../profile-content';
import { Language } from '../services/language';

@Component({
    imports: [MatToolbarModule],

  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})

export class Footer {
  language = inject(Language);
  profile: ProfileInterface = ProfileContent;
}