import {
  ChangeDetectionStrategy,
  Component,
  ViewChild,
  computed,
  inject,
} from '@angular/core';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { ThemeToggleComponent } from '../../../../shared/components/theme-toggle/theme-toggle.component';
import { StepperComponent, StepDef } from '../../../../shared/components/stepper/stepper.component';
import { PersonalStepComponent } from '../../components/personal-step/personal-step.component';
import { AddressStepComponent } from '../../components/address-step/address-step.component';
import { ProfessionalStepComponent } from '../../components/professional-step/professional-step.component';
import { SummaryStepComponent } from '../../components/summary-step/summary-step.component';
import { RegistrationStore } from '../../../../core/store/registration.store';

const STEPS: StepDef[] = [
  { label: 'Dados Pessoais', icon: 'user' },
  { label: 'Endereço', icon: 'map-pin' },
  { label: 'Profissional', icon: 'briefcase' },
  { label: 'Resumo', icon: 'file-text' },
];

@Component({
  selector: 'app-registration-page',
  standalone: true,
  imports: [
    IconComponent,
    ThemeToggleComponent,
    StepperComponent,
    PersonalStepComponent,
    AddressStepComponent,
    ProfessionalStepComponent,
    SummaryStepComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './registration-page.component.html',
})
export class RegistrationPageComponent {
  protected readonly store = inject(RegistrationStore);
  protected readonly steps = STEPS;
  protected readonly nextLabel = computed(() =>
    this.store.currentStep() === 2 ? 'Ver Resumo' : 'Próximo',
  );

  @ViewChild(PersonalStepComponent) personalStep?: PersonalStepComponent;
  @ViewChild(AddressStepComponent) addressStep?: AddressStepComponent;
  @ViewChild(ProfessionalStepComponent) professionalStep?: ProfessionalStepComponent;

  next(): void {
    const step = this.store.currentStep();
    if (step === 0 && !this.personalStep?.save()) return;
    if (step === 1 && !this.addressStep?.save()) return;
    if (step === 2 && !this.professionalStep?.save()) return;
    if (step < 3) {
      this.store.next();
    }
  }

  previous(): void {
    this.store.previous();
  }

  reset(): void {
    this.store.reset();
  }

  onEnterAdvanceStep(event: Event): void {
    if (this.store.currentStep() >= 3) {
      return;
    }
    const target = event.target as HTMLElement | null;
    if (!target || target.tagName === 'TEXTAREA') {
      return;
    }
    if (target.closest('button')) {
      return;
    }
    const tag = target.tagName;
    if (tag !== 'INPUT' && tag !== 'SELECT') {
      return;
    }
    event.preventDefault();
    this.next();
  }
}
