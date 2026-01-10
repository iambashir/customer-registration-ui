import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../../../core/services/customer.service';
import { customarInfo } from '../../../../core/models/customer-info.model';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule  // ✅ Add this for routerLink to work
  ],
  templateUrl: './customer-form.component.html'
})
export class CustomerFormComponent implements OnInit {

  form!: FormGroup;
  id!: number;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private service: CustomerService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    // ---------- FORM ----------
this.form = this.fb.group({
  fullName: ['', Validators.required],
  phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
  email: ['', [Validators.required, Validators.email]],
  birthDate: ['', [Validators.required, this.ageValidator]],
  meritalStatus: [false, Validators.required],
  gender: ['', Validators.required],
  city: ['', Validators.required],
  zipCode: ['', [Validators.required, Validators.pattern('^[0-9]{1,5}$')]],
  address: ['', Validators.required]
});


    // ---------- EDIT MODE ----------
    const paramId = this.route.snapshot.paramMap.get('id');
    if (paramId) {
      this.id = Number(paramId);
      this.isEdit = true;

      this.service.getById(this.id).subscribe({
        next: (res: customarInfo) => {
          this.form.patchValue(res);   // ✅ AUTO FILL FORM
        },
        error: (err: any) => console.error(err)
      });
    }
  }

  // ---------- AGE VALIDATOR ----------
  ageValidator(control: AbstractControl) {
    if (!control.value) return null;

    const birthDate = new Date(control.value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age >= 18 ? null : { underAge: true };
  }

  // ---------- SUBMIT ----------
submit() {
  if (this.form.invalid) {
    this.form.markAllAsTouched(); // highlight errors
    return;
  }

   if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const payload = {
    ...this.form.value,
    birthDate: new Date(this.form.value.birthDate).toISOString() // <-- convert to UTC
  };

  if (this.isEdit) {
    this.service.update(this.id, payload).subscribe({ /* ... */ });
  } else {
    this.service.create(payload).subscribe({ /* ... */ });
  }

  //const payload = this.form.value;

  if (this.isEdit) {
    this.service.update(this.id, payload).subscribe({
      next: () => {
        alert('Customer updated successfully');
        this.router.navigate(['/customers']);
      },
      error: err => console.error(err)
    });
  } else {
    this.service.create(payload).subscribe({
      next: () => {
        alert('Customer saved successfully');
        this.router.navigate(['/customers']);
      },
      error: err => console.error(err)
    });
  }
}


}
