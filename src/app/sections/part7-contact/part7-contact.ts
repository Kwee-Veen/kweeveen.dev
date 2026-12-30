import { Clipboard } from '@angular/cdk/clipboard';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Language } from '../../services/language';
import { Contact, ContactContent } from './part7-content';

@Component({
  imports: [MatButtonModule],
  selector: 'app-part7-contact',
  styleUrl: './part7-contact.css',
  templateUrl: './part7-contact.html',
})

export class Part7Contact {
  protected lang = inject(Language).lang;
  protected readonly content: ContactContent = Contact;
  protected readonly emailAddress = `${Contact.email.user}@${Contact.email.domain}`;
  private clipboard = inject(Clipboard);
  private snackBar = inject(MatSnackBar);

  protected copyEmail() {
    const message = this.clipboard.copy(this.emailAddress)
      ? `${this.content.email.copied[this.lang()]}: ${this.emailAddress}`
      : this.emailAddress;
    this.snackBar.open(message, undefined, { duration: 4000 });
  }
}