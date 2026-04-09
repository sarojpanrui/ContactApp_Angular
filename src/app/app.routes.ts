import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { AddContact } from './Pages/add-contact/add-contact';

export const routes: Routes = [
    {path:"", component:Home},
    {path:"add", component:AddContact},
    
];
