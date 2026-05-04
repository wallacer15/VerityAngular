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
import { CepService } from '../../../../core/services/cep.service';
import { RegistrationStore } from '../../../../core/store/registration.store';
import { ESTADOS } from '../../../../shared/utils/estados';
import { unmaskDigits } from '../../../../shared/utils/masks';
import type { AddressData } from '../../../../core/models/address.model';

@Component({
  selector: 'app-address-step',
  standalone: true,
  imports: [ReactiveFormsModule, IconComponent, FormFieldErrorComponent, MaskDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './address-step.component.html',
})
export class AddressStepComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly cep = inject(CepService);
  private readonly store = inject(RegistrationStore);
  private readonly destroyRef = inject(DestroyRef);

  readonly estados = ESTADOS;
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form: FormGroup = this.fb.group({
    cep: ['', [Validators.required, Validators.pattern(/^\d{5}-\d{3}$/)]],
    endereco: ['', Validators.required],
    bairro: ['', Validators.required],
    cidade: ['', Validators.required],
    estado: ['', Validators.required],
  });

  ngOnInit(): void {
    const existing = this.store.address();
    if (existing) {
      this.form.patchValue(existing);
    }
    this.form.controls['cep'].valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value: string) => {
        const digits = unmaskDigits(value ?? '');
        if (digits.length === 8) {
          this.fetchCep(digits);
        }
      });
  }

  save(): boolean {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return false;
    }
    this.store.setAddress(this.form.getRawValue() as AddressData);
    return true;
  }

  private fetchCep(cep: string): void {
    this.errorMessage.set(null);
    this.loading.set(true);
    this.cep
      .lookup(cep)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (addr) => {
          this.form.patchValue({
            endereco: addr.logradouro,
            bairro: addr.bairro,
            cidade: addr.cidade,
            estado: addr.estado,
          });
          this.loading.set(false);
        },
        error: (err: Error) => {
          this.errorMessage.set(err.message ?? 'Erro ao buscar CEP');
          this.loading.set(false);
        },
      });
  }
}
