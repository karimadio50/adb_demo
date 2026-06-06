import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  email = '';
  subscribed = false;

  subscribe(event: Event): void {
    event.preventDefault();
    if (this.email) {
      this.subscribed = true;
      this.email = '';
      setTimeout(() => (this.subscribed = false), 5000);
    }
  }
}
