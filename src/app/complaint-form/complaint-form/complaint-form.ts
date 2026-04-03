import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-complaint-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './complaint-form.html',
  styleUrl: './complaint-form.css',
})
export class ComplaintForm {
  @Output() formClosed = new EventEmitter<void>();
 
  complaint = {
    category: '',
    bookingId: '',
    title: '',
    description: '',
    contactPreference: ''
  };
 
  submitted = false;
  submitSuccess = false;
  errorMessage = '';
  showDescriptionWarning = false;
 
  categories = [
    { value: 'room', label: 'Room Issue', icon: 'fa-door-open' },
    { value: 'service', label: 'Service Issue', icon: 'fa-concierge-bell' },
    { value: 'booking', label: 'Booking Issue', icon: 'fa-calendar-alt' },
    { value: 'other', label: 'Other', icon: 'fa-ellipsis-h' }
  ];
 
  get isFormValid(): boolean {
    return !!(
      this.complaint.category &&
      this.complaint.bookingId &&
      this.complaint.title.length >= 10 &&
      this.complaint.title.length <= 100 &&
      this.complaint.description.length >= 20 &&
      this.complaint.description.length <= 500 &&
      this.complaint.contactPreference
    );
  }
 
  get titleLength(): number {
    return this.complaint.title.length;
  }
 
  get descLength(): number {
    return this.complaint.description.length;
  }
 
  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.showDescriptionWarning = false;

    if (!this.isFormValid) {
      this.errorMessage = 'Please fill in all required fields with valid information';
      return;
    }
 
    const hasMissing =
      !this.complaint.category ||
      !this.complaint.bookingId ||
      !this.complaint.title ||
      !this.complaint.description ||
      !this.complaint.contactPreference;
 
    if (hasMissing) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }
 
    if (this.complaint.description.length < 20) {
      this.showDescriptionWarning = true;
      this.errorMessage = 'Please provide more details to help us resolve your issue';
      return;
    }
 
    if (this.complaint.title.length < 10) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }
 
    // Success
    this.submitSuccess = true;
  }
 
  onReset(): void {
    this.complaint = {
      category: '',
      bookingId: '',
      title: '',
      description: '',
      contactPreference: ''
    };
    this.submitted = false;
    this.errorMessage = '';
    this.showDescriptionWarning = false;
    this.submitSuccess = false;
  }
 
  closeForm(): void {
    this.onReset();
    this.formClosed.emit();
  }
}
