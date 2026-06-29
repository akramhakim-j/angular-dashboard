import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  get<T>(url: string, options?: object) {
    return this.http.get<T>(url, options);
  }

  post<T>(url: string, body: any, options?: object) {
    return this.http.post<T>(url, body, options);
  }

  put<T>(url: string, body: any, options?: object) {
    return this.http.put<T>(url, body, options);
  }

  delete<T>(url: string, options?: object) {
    return this.http.delete<T>(url, options);
  }
}
