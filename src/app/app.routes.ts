import { Routes } from '@angular/router';
import { ComplaintForm } from './complaint-form/complaint-form/complaint-form';
import { Home } from './home/home/home';
import { CustomerLayout } from './layouts/customer-layout/customer-layout';
import { CustomerSidebar } from './layouts/customer-sidebar/customer-sidebar';
import { ViewComplaints } from './view-complaints/view-complaints';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'complaint',
    component: ComplaintForm
  },
  {
    path: 'register-complaint',
    redirectTo: 'complaint',
    pathMatch: 'full'
  },
  
  {
    path: 'customer',
    component: CustomerLayout,
    children: [
      { path: 'home', component: Home },
      { path: 'register-complaint', component: ComplaintForm},
      {path: 'view-complaints', component: ViewComplaints},
      { path: '', redirectTo: 'home', pathMatch: 'full' } // default route
    ]
  },

  { path: '', redirectTo: '/customer/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/customer/home' }
];

