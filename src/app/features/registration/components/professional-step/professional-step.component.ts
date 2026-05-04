import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { FormFieldErrorComponent } from '../../../../shared/components/form-field-error/form-field-error.component';
import { MaskDirective } from '../../../../shared/directives/mask.directive';
import { ProfessionService } from '../../../../core/services/profession.service';
import { RegistrationStore } from '../../../../core/store/registration.store';
import { parseCurrency } from '../../../../shared/utils/currency';
import { applyMask } from '../../../../shared/utils/masks';
import type { Profession } from '../../../../core/models/profession.model';
import type { ProfessionalData } from '../../../../core/models/registration.model';
import type { AbstractControl, ValidationErrors } from '@angular/forms';

function minSalaryValidator(control: AbstractControl): ValidationErrors | null {
  const value = parseCurrency(control.value as string | null);
  return value > 0 ? null : { min: true };
}

@Component({
  selector: 'app-professional-step',
  standalone: true,
  imports: [ReactiveFormsModule, IconComponent, FormFieldErrorComponent, MaskDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './professional-step.component.html',
})
export class ProfessionalStepComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly professionService = inject(ProfessionService);
  private readonly store = inject(RegistrationStore);
  private readonly destroyRef = inject(DestroyRef);

  readonly professions = signal<Profession[]>([]);
  readonly loadingProfessions = signal(false);

  readonly form: FormGroup = this.fb.group({
    empresa: ['', [Validators.required, Validators.minLength(2)]],
    profissao: ['', Validators.required],
    salario: ['', [Validators.required, minSalaryValidator]],
    tempoEmpresa: [''],
  });

  ngOnInit(): void {
    const existing = this.store.professional();
    if (existing) {
      this.form.patchValue({
        empresa: existing.empresa,
        profissao: existing.profissao,
        salario: applyMask('moeda', String(Math.round(existing.salario * 100))),
        tempoEmpresa: existing.tempoEmpresa,
      });
    }
    this.loadingProfessions.set(true);
    this.professionService
      .list()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (list) => {
          this.professions.set(list);
          this.loadingProfessions.set(false);
        },
        error: () => {
          this.loadingProfessions.set(false);
        },
      });
  }

  save(): boolean {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return false;
    }
    const raw = this.form.getRawValue() as {
      empresa: string;
      profissao: string;
      salario: string;
      tempoEmpresa: string;
    };
    const data: ProfessionalData = {
      empresa: raw.empresa,
      profissao: raw.profissao,
      salario: parseCurrency(raw.salario),
      tempoEmpresa: raw.tempoEmpresa,
    };
    this.store.setProfessional(data);
    return true;
  }
}
