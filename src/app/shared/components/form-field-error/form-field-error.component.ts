import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-form-field-error',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible) {
      <p class="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
        <app-icon name="alert-circle" [size]="14" />
        <span>{{ message }}</span>
      </p>
    }
  `,
})
export class FormFieldErrorComponent {
  @Input({ required: true }) control!: AbstractControl | null;
  @Input() messages: Record<string, string> = {};

  get visible(): boolean {
    if (!this.control) {
      return false;
    }
    return this.control.invalid && (this.control.touched || this.control.dirty);
  }

  get message(): string {
    if (!this.control?.errors) {
      return '';
    }
    const key = Object.keys(this.control.errors)[0];
    if (this.messages[key]) {
      return this.messages[key];
    }
    return defaultMessage(key, this.control.errors[key]);
  }
}

function defaultMessage(key: string, value: unknown): string {
  switch (key) {
    case 'required':
      return 'Campo obrigatório.';
    case 'minlength':
      return `Mínimo ${(value as { requiredLength?: number })?.requiredLength ?? ''} caracteres.`;
    case 'maxlength':
      return 'Tamanho excedido.';
    case 'email':
      return 'Email inválido.';
    case 'pattern':
      return 'Formato inválido.';
    case 'min':
      return 'Valor abaixo do mínimo.';
    case 'cpf':
      return 'CPF inválido.';
    case 'birthDate':
      return value === 'future'
        ? 'Data não pode ser futura.'
        : value === 'tooYoung'
          ? 'Idade mínima 16 anos.'
          : value === 'tooOld'
            ? 'Data inválida.'
            : 'Data inválida.';
    default:
      return 'Valor inválido.';
  }
}
