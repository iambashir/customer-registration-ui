import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CustomerService } from '../../../../core/services/customer.service';
import { customarInfo } from '../../../../core/models/customer-info.model';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [
    CommonModule,     // ✅ for *ngFor, *ngIf
    RouterModule      // ✅ for routerLink
  ],
  templateUrl: './customer-list.component.html'
})
export class CustomerListComponent implements OnInit {

  customers: customarInfo[] = [];

  constructor(private service: CustomerService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(res => {
      this.customers = res;
    });
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => {
      this.load();
    });
  }
}
