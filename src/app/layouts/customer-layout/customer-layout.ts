import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Router } from 'express';
import { CustomerSidebar } from '../customer-sidebar/customer-sidebar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ComplaintForm } from '../../complaint-form/complaint-form/complaint-form';
@Component({
  selector: 'app-customer-layout',
  imports: [RouterOutlet, CustomerSidebar,CommonModule, FormsModule, ComplaintForm ],
  templateUrl: './customer-layout.html',
  styleUrl: './customer-layout.css',
})
export class CustomerLayout {}
