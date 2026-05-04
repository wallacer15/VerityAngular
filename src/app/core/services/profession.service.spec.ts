import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { ProfessionService } from './profession.service';
import { PROFESSIONS } from '../../../mocks/data';

describe('ProfessionService', () => {
  let service: ProfessionService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProfessionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('busca lista em /api/professions', async () => {
    const promise = firstValueFrom(service.list());

    const req = httpMock.expectOne('/api/professions');
    expect(req.request.method).toBe('GET');
    req.flush(PROFESSIONS);

    const list = await promise;
    expect(list.length).toBeGreaterThanOrEqual(5);
    expect(list.find((p) => p.name === 'Desenvolvedor Front-End')).toBeTruthy();
  });
});
