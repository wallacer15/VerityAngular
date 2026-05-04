import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProfessionalStepComponent } from './professional-step.component';
import { RegistrationStore } from '../../../../core/store/registration.store';
import { PROFESSIONS } from '../../../../../mocks/data';

describe('ProfessionalStepComponent', () => {
  let fixture: ComponentFixture<ProfessionalStepComponent>;
  let component: ProfessionalStepComponent;
  let store: RegistrationStore;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessionalStepComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    fixture = TestBed.createComponent(ProfessionalStepComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(RegistrationStore);
    httpMock = TestBed.inject(HttpTestingController);
    store.reset();
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('cria o componente', () => {
    expect(component).toBeTruthy();
    httpMock.expectOne('/api/professions').flush(PROFESSIONS);
  });

  it('carrega lista de profissões', () => {
    httpMock.expectOne('/api/professions').flush(PROFESSIONS);
    fixture.detectChanges();
    expect(component.professions().length).toBeGreaterThanOrEqual(5);
  });

  it('save bloqueia quando inválido', () => {
    httpMock.expectOne('/api/professions').flush(PROFESSIONS);
    expect(component.save()).toBeFalse();
    expect(store.professional()).toBeNull();
  });

  it('save persiste salário em number quando válido', () => {
    httpMock.expectOne('/api/professions').flush(PROFESSIONS);
    component.form.patchValue({
      empresa: 'ACME',
      profissao: 'Desenvolvedor Front-End',
      salario: 'R$ 5.000,00',
      tempoEmpresa: '1 ano',
    });
    expect(component.save()).toBeTrue();
    expect(store.professional()?.salario).toBe(5000);
  });

  it('rejeita salário zero', () => {
    httpMock.expectOne('/api/professions').flush(PROFESSIONS);
    component.form.patchValue({
      empresa: 'ACME',
      profissao: 'Desenvolvedor Front-End',
      salario: 'R$ 0,00',
      tempoEmpresa: '',
    });
    expect(component.save()).toBeFalse();
  });
});
