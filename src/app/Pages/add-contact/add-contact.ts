import { Component, inject, signal } from '@angular/core';
import { contact } from '../../models/contact';
import { ContactService } from '../../services/contact-service';
import { Router } from '@angular/router';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-add-contact',
  imports: [],
  templateUrl: './add-contact.html',
  styleUrl: './add-contact.css',
})
export class AddContact {
  contactService = inject(ContactService);
  router=inject(Router)

  name = signal<string>('');
  phone = signal<string>('');
  email = signal<string>('');
  company = signal<string>('');
  address = signal<string>('');

  addContact() {
    const c = {
      id:0,
      name: this.name(),
      phone: this.phone(),
      email: this.email(),
      company: this.company(),
      address: this.address(),
      favorite: false,
      createdAt: new Date().toISOString(),
    };

    this.contactService.AddContact(c).subscribe(() => {
      console.log('Contact added successfully');
      toast.success("Added Successfully")

      this.name.set('');
      this.phone.set('');
      this.email.set('');
      this.company.set('');
      this.address.set('');

      this.router.navigate([''])
    });
  }

 
  
}