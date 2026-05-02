import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { customarInfo } from '../models/customer-info.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  // private baseUrl = 'http://localhost:5000/api/customers';
  private baseUrl = 'http://backend-crud.runasp.net/api/customers';

  constructor(private http: HttpClient) {}

  getAll() {
  return this.http.get<customarInfo[]>(this.baseUrl);
}

getById(id: number) {
  return this.http.get<customarInfo>(`${this.baseUrl}/${id}`);
}

create(data: customarInfo) {
  return this.http.post(this.baseUrl, data);
}

update(id: number, data: customarInfo) {
  return this.http.put(`${this.baseUrl}/${id}`, data);
}

delete(id: number) {
  return this.http.delete(`${this.baseUrl}/${id}`);
}

getCount() {
  return this.http.get<{ totalCustomers: number }>(`${this.baseUrl}/count`);
}


}
