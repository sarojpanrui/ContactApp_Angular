import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './Pages/home/home';
import { Navber } from './Components/navber/navber';
import { ContactCard } from './Components/contact-card/contact-card';
import { NgxSonnerToaster } from 'ngx-sonner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Home,Navber,ContactCard,NgxSonnerToaster],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ContactsApp');
}
