import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SummaryStepComponent } from './summary-step.component';
import { RegistrationStore } from '../../../../core/store/registration.store';
import { PdfService } from '../../../../core/services/pdf.service';

describe('SummaryStepComponent', () => {
  let fixture: ComponentFixture<SummaryStepComponent>;
  let component: SummaryStepComponent;
  let store: RegistrationStore;
  let pdfSpy: jasmine.Spy;

  beforeEach(async () => {
    pdfSpy = jasmine.createSpy('exportRegistration');
    await TestBed.configureTestingModule({
      imports: [SummaryStepComponent],
      providers: [{ provide: PdfService, useValue: { exportRegistration: pdfSpy } }],
    }).compileComponents();
    fixture = TestBed.createComponent(SummaryStepComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(RegistrationStore);
    store.reset();
  });

  it('cria o componente', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('renderiza seções quando store tem dados', () => {
    store.setPersonal({
      nome: 'João',
      dataNascimento: '01/01/1990',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'a@b.c',
    });
    store.setAddress({
      cep: '01001-000',
      endereco: 'Rua X',
      bairro: 'Centro',
      cidade: 'SP',
      estado: 'SP',
    });
    store.setProfessional({
      empresa: 'ACME',
      profissao: 'Front',
      salario: 5000,
      tempoEmpresa: '',
    });
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('João');
    expect(text).toContain('Rua X');
    expect(text).toContain('ACME');
  });

  it('exportPdf chama PdfService quando tem dados', () => {
    store.setPersonal({
      nome: 'João',
      dataNascimento: '01/01/1990',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'a@b.c',
    });
    store.setAddress({
      cep: '01001-000',
      endereco: 'Rua X',
      bairro: 'Centro',
      cidade: 'SP',
      estado: 'SP',
    });
    store.setProfessional({
      empresa: 'ACME',
      profissao: 'Front',
      salario: 5000,
      tempoEmpresa: '1 ano',
    });
    fixture.detectChanges();
    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    btn.click();
    expect(pdfSpy).toHaveBeenCalledTimes(1);
  });

  it('exportPdf não chama service quando dados incompletos', () => {
    fixture.detectChanges();
    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    btn.click();
    expect(pdfSpy).not.toHaveBeenCalled();
  });
});
