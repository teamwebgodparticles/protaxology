import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  private apiUrl = 'https://godparticles.uk/demo/database/protaxology.php'; // PHP API URL

  constructor(private http: HttpClient) { }

  getteam(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?table=teams`);
  }
  getclients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?table=clients`);
  }
  gettestimonials(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?table=testimonials`);
  }
  getcorevalue(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?table=corevalue`);
  }
  getcareers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?table=careers`);
  }
  getblogs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?table=blogs`);
  }
}
