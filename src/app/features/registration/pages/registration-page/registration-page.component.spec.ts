import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { RegistrationPageComponent } from './registration-page.component';
import { RegistrationStore } from '../../../../core/store/registration.store';
import { PdfService } from '../../../../core/services/pdf.service';
import { PROFESSIONS } from '../../../../../mocks/data';

describe('RegistrationPageComponent', () => {
  let fixture: ComponentFixture<RegistrationPageComponent>;
  let component: RegistrationPageComponent;
  let store: RegistrationStore;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationPageComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: PdfService, useValue: { exportRegistration: jasmine.createSpy() } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(RegistrationPageComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(RegistrationStore);
    httpMock = TestBed.inject(HttpTestingController);
    store.reset();
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('cria a página', () => {
    expect(component).toBeTruthy();
    expect(store.currentStep()).toBe(0);
  });

  it('bloqueia next quando step inválido', () => {
    component.next();
    expect(store.currentStep()).toBe(0);
  });

  it('Enter em campo avança quando a etapa atual é válida', () => {
    component.personalStep!.form.setValue({
      nome: 'João da Silva',
      dataNascimento: '15/03/1990',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'joao@example.com',
    });
    fixture.detectChanges();
    const nomeEl = fixture.nativeElement.querySelector('#nome') as HTMLInputElement;
    nomeEl.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    expect(store.currentStep()).toBe(1);
  });

  it('Enter em campo não avança quando a etapa atual é inválida', () => {
    fixture.detectChanges();
    const nomeEl = fixture.nativeElement.querySelector('#nome') as HTMLInputElement;
    nomeEl.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    expect(store.currentStep()).toBe(0);
  });

  it('avança steps quando válidos', () => {
    component.personalStep!.form.setValue({
      nome: 'João da Silva',
      dataNascimento: '15/03/1990',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'joao@example.com',
    });
    component.next();
    fixture.detectChanges();
    expect(store.currentStep()).toBe(1);
    expect(store.completedSteps().has(0)).toBeTrue();

    component.addressStep!.form.setValue({
      cep: '01001-000',
      endereco: 'Praça da Sé',
      bairro: 'Sé',
      cidade: 'São Paulo',
      estado: 'SP',
    });
    httpMock.expectOne('https://viacep.com.br/ws/01001000/json/').flush({
      cep: '01001-000',
      logradouro: 'Praça da Sé',
      bairro: 'Sé',
      localidade: 'São Paulo',
      uf: 'SP',
    });
    component.next();
    fixture.detectChanges();
    expect(store.currentStep()).toBe(2);

    httpMock.expectOne('/api/professions').flush(PROFESSIONS);
    fixture.detectChanges();

    component.professionalStep!.form.patchValue({
      empresa: 'ACME',
      profissao: 'Desenvolvedor Front-End',
      salario: 'R$ 5.000,00',
      tempoEmpresa: '1 ano',
    });
    component.next();
    fixture.detectChanges();
    expect(store.currentStep()).toBe(3);
  });

  it('previous decrementa step', () => {
    store.goTo(2);
    fixture.detectChanges();
    httpMock.match(() => true).forEach((r) => r.flush(PROFESSIONS));
    component.previous();
    expect(store.currentStep()).toBe(1);
  });

  it('reset volta ao início', () => {
    store.goTo(3);
    component.reset();
    expect(store.currentStep()).toBe(0);
    expect(store.completedSteps().size).toBe(0);
  });
});
