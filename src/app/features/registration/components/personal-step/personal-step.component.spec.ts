import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { PersonalStepComponent } from './personal-step.component';
import { RegistrationStore } from '../../../../core/store/registration.store';

describe('PersonalStepComponent', () => {
  let fixture: ComponentFixture<PersonalStepComponent>;
  let component: PersonalStepComponent;
  let store: RegistrationStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalStepComponent],
      providers: [provideHttpClient(withFetch())],
    }).compileComponents();
    fixture = TestBed.createComponent(PersonalStepComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(RegistrationStore);
    store.reset();
    fixture.detectChanges();
  });

  it('cria o componente', () => {
    expect(component).toBeTruthy();
  });

  it('save retorna false e marca touched quando inválido', () => {
    expect(component.save()).toBeFalse();
    expect(component.form.controls['nome'].touched).toBeTrue();
    expect(store.personal()).toBeNull();
  });

  it('save persiste no store quando válido', () => {
    component.form.setValue({
      nome: 'João da Silva',
      dataNascimento: '15/03/1990',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'joao@example.com',
    });
    expect(component.save()).toBeTrue();
    expect(store.personal()?.nome).toBe('João da Silva');
  });

  it('hidrata form a partir do store ao inicializar', () => {
    store.setPersonal({
      nome: 'Maria',
      dataNascimento: '10/05/1985',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'm@x.c',
    });
    const f = TestBed.createComponent(PersonalStepComponent);
    f.detectChanges();
    expect(f.componentInstance.form.value.nome).toBe('Maria');
  });
});
