import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { contact } from '../models/contact';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  api = 'http://localhost:3000/contacts';
  http = inject(HttpClient);

  GetContacts():Observable<contact[]> {
    return this.http.get<contact[]>(this.api);
  }

  AddContact(data:contact):Observable<contact>{
    return this.http.post<contact>(this.api,data);
  }

  DeleteContact(id:number):Observable<contact>{
    return this.http.delete<contact>(`${this.api}/${id}`);
  }

  UpdateContact(id:number, data:contact):Observable<contact>{
    return this.http.put<contact>(`${this.api}/${id}`,data);
  }

  GetById(id:number):Observable<contact>{
    return this.http.get<contact>(`${this.api}/${id}`)
  }

  
}
