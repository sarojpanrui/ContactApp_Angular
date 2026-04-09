import { Component, inject, signal } from '@angular/core';
import { ContactService } from '../../services/contact-service';
import { contact } from '../../models/contact';
import { ContactCard } from '../../Components/contact-card/contact-card';

@Component({
  selector: 'app-home',
  imports: [ContactCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  contactService=inject(ContactService)
  contacts = signal<contact[]>([]);

  ngOnInit(){
    this.getContats();
  }

  getContats(){
    this.contactService.GetContacts().subscribe((data:contact[])=>{
      this.contacts.set(data);
      console.log(this.contacts())
    })
  }
}
