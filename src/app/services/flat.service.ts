import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Flat } from '../models/flat.model';

@Injectable({
  providedIn: 'root'
})
export class FlatService {
  private readonly apiUrl = 'https://localhost:7033/api/flats';
  private readonly http = inject(HttpClient);

  getFlats(isAvailable?: boolean): Observable<Flat[]> {
    const params = isAvailable !== undefined ? { isAvailable: isAvailable.toString() } : {};
    return this.http.get<Flat[]>(this.apiUrl, { params });
  }

  getFlat(id: number): Observable<Flat> {
    return this.http.get<Flat>(`${this.apiUrl}/${id}`);
  }
}
