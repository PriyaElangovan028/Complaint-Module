import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Complaint {
  id: number;
  complaintCategory: string;
  bookingId: number;
  complaintTitle: string;
  complaintDescription: string;
  contactPreference: string;
  submittedDate: string;
  expectedResolutionDate: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  priority: string;
  assignedStaff: {
    id: number;
    name: string;
  };
}

@Component({
  selector: 'app-view-complaints',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './view-complaints.html',
  styleUrls: ['./view-complaints.css']
})
export class ViewComplaints implements OnInit {

  complaints: Complaint[] = [];
  paginatedData: Complaint[] = [];

  currentPage = 1;
  pageSize = 8;
  totalPages = 0;

  selectedComplaint: Complaint | null = null;
  editMode = false;

  ngOnInit() {
    this.generateDummyData();
    this.updatePagination();
  }

  generateDummyData() {
    for (let i = 1; i <= 50; i++) {
      this.complaints.push({
        id: i,
        complaintCategory: 'SERVICE_ISSUE',
        bookingId: 100 + i,
        complaintTitle: `Complaint ${i}`,
        complaintDescription: `Detailed description for complaint ${i}`,
        contactPreference: 'EMAIL',
        submittedDate: '2026-03-30',
        expectedResolutionDate: '2026-04-09',
        status: this.getStatus(i),
        priority: 'MEDIUM',
        assignedStaff: { id: i, name: 'John Doe' }
      });
    }
  }

  getStatus(i: number): any {
    if (i % 4 === 0) return 'CLOSED';
    if (i % 3 === 0) return 'RESOLVED';
    if (i % 2 === 0) return 'IN_PROGRESS';
    return 'OPEN';
  }

  updatePagination() {
    this.totalPages = Math.ceil(this.complaints.length / this.pageSize);
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedData = this.complaints.slice(start, start + this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

  openDetails(c: Complaint) {
    this.selectedComplaint = { ...c };
    this.editMode = false;
  }

  enableEdit() {
    if (this.selectedComplaint?.status === 'OPEN') {
      this.editMode = true;
    }
  }

  saveEdit() {
    const index = this.complaints.findIndex(c => c.id === this.selectedComplaint?.id);
    if (index !== -1 && this.selectedComplaint) {
      this.complaints[index] = { ...this.selectedComplaint };
      this.updatePagination();
    }
    this.editMode = false;
  }

  closeModal() {
    this.selectedComplaint = null;
    this.editMode = false;
  }

  getStatusClass(status: string) {
    return {
      'badge-open': status === 'OPEN',
      'badge-progress': status === 'IN_PROGRESS',
      'badge-resolved': status === 'RESOLVED',
      'badge-closed': status === 'CLOSED'
    };
  }
}