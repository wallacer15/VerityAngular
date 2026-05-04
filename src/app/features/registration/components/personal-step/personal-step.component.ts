import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { FormFieldErrorComponent } from '../../../../shared/components/form-field-error/form-field-error.component';
import { MaskDirective } from '../../../../shared/directives/mask.directive';
import { cpfValidator } from '../../../../shared/validators/cpf.validator';
import { birthDateValidator } from '../../../../shared/validators/birth-date.validator';
import { RegistrationStore } from '../../../../core/store/registration.store';
import type { PersonalData } from '../../../../core/models/registration.model';

@Component({
  selector: 'app-personal-step',
  standalone: true,
  imports: [ReactiveFormsModule, IconComponent, FormFieldErrorComponent, MaskDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './personal-step.component.html',
})
export class PersonalStepComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(RegistrationStore);

  readonly form: FormGroup = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    dataNascimento: ['', [Validators.required, birthDateValidator]],
    cpf: ['', [Validators.required, cpfValidator]],
    telefone: [
      '',
      [Validators.required, Validators.pattern(/^\(\d{2}\)\s\d{4,5}-\d{4}$/)],
    ],
    email: ['', [Validators.required, Validators.email]],
  });

  ngOnInit(): void {
    const existing = this.store.personal();
    if (existing) {
      this.form.patchValue(existing);
    }
  }

  save(): boolean {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return false;
    }
    this.store.setPersonal(this.form.getRawValue() as PersonalData);
    return true;
  }
}
