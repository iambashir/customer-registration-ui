import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../../../../core/services/customer.service';
import { interval, Subscription } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [CommonModule,
        RouterModule  // ✅ Add this for routerLink to work
  ],
  templateUrl: './customer-dashboard.component.html'
})
export class CustomerDashboardComponent implements OnInit, OnDestroy {

  totalCustomers = 0;
  private refreshSub!: Subscription;

  constructor(private service: CustomerService) {}

  ngOnInit(): void {
    // Initial fetch
    this.loadCount();

    // Refresh every 1 second (1000 ms)
    this.refreshSub = interval(1000).subscribe(() => {
      this.loadCount();
    });
  }

  loadCount() {
    this.service.getCount().subscribe({
      next: (res: any) => {
        this.totalCustomers = res.totalCustomers;
      },
      error: err => console.error(err)
    });
  }

  ngOnDestroy(): void {
    // Unsubscribe to avoid memory leaks
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
    }
  }

}
