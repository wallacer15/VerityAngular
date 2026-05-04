import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, throwError } from 'rxjs';
import type { AddressLookup, ViaCepResponse } from '../models/address.model';

@Injectable({ providedIn: 'root' })
export class CepService {
  private readonly http = inject(HttpClient);

  lookup(cep: string): Observable<AddressLookup> {
    const clean = (cep ?? '').replace(/\D/g, '');
    if (clean.length !== 8) {
      return throwError(() => new Error('CEP inválido'));
    }
    return this.http.get<ViaCepResponse>(`https://viacep.com.br/ws/${clean}/json/`).pipe(
      map((r) => {
        if (r.erro) {
          throw new Error('CEP não encontrado');
        }
        return {
          logradouro: r.logradouro,
          bairro: r.bairro,
          cidade: r.localidade,
          estado: r.uf,
        } satisfies AddressLookup;
      }),
    );
  }
}
