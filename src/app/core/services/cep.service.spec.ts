import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom, lastValueFrom } from 'rxjs';
import { CepService } from './cep.service';

describe('CepService', () => {
  let service: CepService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CepService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('mapeia ViaCEP para AddressLookup', async () => {
    const promise = firstValueFrom(service.lookup('01001-000'));

    const req = httpMock.expectOne('https://viacep.com.br/ws/01001000/json/');
    expect(req.request.method).toBe('GET');
    req.flush({
      cep: '01001-000',
      logradouro: 'Praça da Sé',
      bairro: 'Sé',
      localidade: 'São Paulo',
      uf: 'SP',
    });

    const result = await promise;
    expect(result.cidade).toBe('São Paulo');
    expect(result.estado).toBe('SP');
    expect(result.bairro).toBe('Sé');
    expect(result.logradouro).toBe('Praça da Sé');
  });

  it('rejeita CEP com menos de 8 dígitos antes de bater na rede', async () => {
    await expectAsync(lastValueFrom(service.lookup('123'))).toBeRejectedWithError(/inválido/i);
    httpMock.expectNone(() => true);
  });

  it('emite erro quando ViaCEP retorna { erro: true }', async () => {
    const promise = lastValueFrom(service.lookup('99999-999'));
    const req = httpMock.expectOne('https://viacep.com.br/ws/99999999/json/');
    req.flush({ erro: true });
    await expectAsync(promise).toBeRejectedWithError(/não encontrado/i);
  });
});
