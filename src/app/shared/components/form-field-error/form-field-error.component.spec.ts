import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, Validators } from '@angular/forms';
import { FormFieldErrorComponent } from './form-field-error.component';

describe('FormFieldErrorComponent', () => {
  let fixture: ComponentFixture<FormFieldErrorComponent>;
  let component: FormFieldErrorComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormFieldErrorComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(FormFieldErrorComponent);
    component = fixture.componentInstance;
  });

  it('cria o componente', () => {
    expect(component).toBeTruthy();
  });

  it('não exibe quando control é null', () => {
    component.control = null;
    expect(component.visible).toBeFalse();
  });

  it('não exibe quando válido', () => {
    component.control = new FormControl('ok');
    expect(component.visible).toBeFalse();
  });

  it('exibe quando inválido e touched', () => {
    const c = new FormControl('', Validators.required);
    c.markAsTouched();
    component.control = c;
    expect(component.visible).toBeTrue();
    expect(component.message).toContain('obrigatório');
  });

  it('mostra mensagem custom via messages', () => {
    const c = new FormControl('', Validators.required);
    c.markAsTouched();
    component.control = c;
    component.messages = { required: 'Custom!' };
    expect(component.message).toBe('Custom!');
  });

  it('mensagem padrão para minlength/email/pattern/min/cpf', () => {
    const c1 = new FormControl('a', Validators.minLength(3));
    c1.markAsTouched();
    component.control = c1;
    expect(component.message).toContain('Mínimo');

    const c2 = new FormControl('x', Validators.email);
    c2.markAsTouched();
    component.control = c2;
    expect(component.message).toContain('Email');

    const c3 = new FormControl(0, Validators.min(1));
    c3.markAsTouched();
    component.control = c3;
    expect(component.message).toContain('mínimo');

    const c4 = new FormControl(null);
    c4.setErrors({ cpf: true });
    c4.markAsTouched();
    component.control = c4;
    expect(component.message).toContain('CPF');

    const c5 = new FormControl('x', Validators.pattern(/^z+$/));
    c5.markAsTouched();
    component.control = c5;
    expect(component.message).toContain('inválido');
  });

  it('mapeia erros de birthDate', () => {
    const c = new FormControl(null);
    c.setErrors({ birthDate: 'future' });
    c.markAsTouched();
    component.control = c;
    expect(component.message).toContain('futura');

    c.setErrors({ birthDate: 'tooYoung' });
    expect(component.message).toContain('16');

    c.setErrors({ birthDate: 'tooOld' });
    expect(component.message).toContain('inválida');

    c.setErrors({ birthDate: 'invalid' });
    expect(component.message).toContain('inválida');
  });

  it('fallback para erros desconhecidos', () => {
    const c = new FormControl(null);
    c.setErrors({ random: true });
    c.markAsTouched();
    component.control = c;
    expect(component.message).toBe('Valor inválido.');
  });

  it('mensagem vazia quando errors null', () => {
    component.control = new FormControl('ok');
    expect(component.message).toBe('');
  });
});
