import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { Profession } from '../models/profession.model';

@Injectable({ providedIn: 'root' })
export class ProfessionService {
  private readonly http = inject(HttpClient);

  list(): Observable<Profession[]> {
    return this.http.get<Profession[]>('/api/professions');
  }
}
