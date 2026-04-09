import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navber',
  imports: [RouterLink],
  templateUrl: './navber.html',
  styleUrl: './navber.css',
})
export class Navber {
  isOpen = signal<boolean>(false);

  modalControl() {
  this.isOpen.set(!this.isOpen());
}
 
}
