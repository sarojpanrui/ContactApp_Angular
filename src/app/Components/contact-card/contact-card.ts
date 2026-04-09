import { Component, input, inject, signal, output } from '@angular/core';
import { contact } from '../../models/contact';
import { ContactService } from '../../services/contact-service';
import { Router } from '@angular/router';
import { effect } from '@angular/core';
import { toast } from 'ngx-sonner';


@Component({
  selector: 'app-contact-card',
  imports: [],
  templateUrl: './contact-card.html',
  styleUrl: './contact-card.css',
})
export class ContactCard {
  contact = input.required<contact>();
  router = inject(Router);

  contactService = inject(ContactService);

  isOpen = signal<boolean>(false);

  id = signal<number>(0);
  editname = signal<string>('');
  editphone = signal<string>('');
  editemail = signal<string>('');
  editcompany = signal<string>('');
  editaddress = signal<string>('');
  editFav = signal<boolean>(false);
  createdAt = signal<string>('');

  constructor() {
    effect(() => {
      const c = this.contact();
      this.id.set(c.id);
      this.editname.set(c.name);
      this.editphone.set(c.phone);
      this.editemail.set(c.email);
      this.editcompany.set(c.company);
      this.editaddress.set(c.address);
      this.editFav.set(c.favorite);
      this.createdAt.set(c.createdAt);
    });
  }

  refresh=output<void>();

  deleteService(id: number) {
    this.contactService.DeleteContact(id).subscribe({
      next: () => {
        this.refresh.emit();
        toast.success("Delete Successfully")
      },
    });
  }

  openUpdateModal() {
    this.isOpen.set(true);
  }

  closeUpdateModal() {
    this.isOpen.set(false);
  }

  UpdateUser(id: number) {
    const data: contact = {
      id: this.id(),
      name: this.editname(),
      phone: this.editphone(),
      email: this.editemail(),
      company: this.editcompany(),
      address: this.editaddress(),
      favorite: this.editFav(),
      createdAt: this.createdAt(),
    };
    this.contactService.UpdateContact(id, data).subscribe(() => {
      console.log('update done');
      this.refresh.emit();
      this.isOpen.set(false);
      toast.success("Succesfully Updated")
    });
  }

  profileData = signal<contact | null>(null);
  GetById(id: number) {
    this.contactService.GetById(id).subscribe((data: contact) => {
      this.profileData.set(data);
    });
  }

  isProfileOpen = signal<boolean>(false);
  openProfile(id: number) {
    this.GetById(id);
    this.isProfileOpen.set(true);
  }
  closeProfile() {
    this.isProfileOpen.set(false);
  }
}
