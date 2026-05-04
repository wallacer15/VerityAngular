import { Injectable, computed, signal } from '@angular/core';
import type {
  PersonalData,
  ProfessionalData,
  FullRegistration,
} from '../models/registration.model';
import type { AddressData } from '../models/address.model';

export type StepIndex = 0 | 1 | 2 | 3;

@Injectable({ providedIn: 'root' })
export class RegistrationStore {
  private readonly _personal = signal<PersonalData | null>(null);
  private readonly _address = signal<AddressData | null>(null);
  private readonly _professional = signal<ProfessionalData | null>(null);
  private readonly _currentStep = signal<StepIndex>(0);
  private readonly _completedSteps = signal<ReadonlySet<StepIndex>>(new Set());

  readonly personal = this._personal.asReadonly();
  readonly address = this._address.asReadonly();
  readonly professional = this._professional.asReadonly();
  readonly currentStep = this._currentStep.asReadonly();
  readonly completedSteps = this._completedSteps.asReadonly();

  readonly isComplete = computed(
    () => this._personal() !== null && this._address() !== null && this._professional() !== null,
  );

  readonly fullRegistration = computed<FullRegistration | null>(() => {
    const p = this._personal();
    const a = this._address();
    const pr = this._professional();
    if (!p || !a || !pr) {
      return null;
    }
    return { personal: p, address: a, professional: pr };
  });

  setPersonal(value: PersonalData): void {
    this._personal.set(value);
    this.markCompleted(0);
  }

  setAddress(value: AddressData): void {
    this._address.set(value);
    this.markCompleted(1);
  }

  setProfessional(value: ProfessionalData): void {
    this._professional.set(value);
    this.markCompleted(2);
  }

  goTo(step: StepIndex): void {
    this._currentStep.set(step);
  }

  next(): void {
    const current = this._currentStep();
    if (current < 3) {
      this._currentStep.set((current + 1) as StepIndex);
    }
  }

  previous(): void {
    const current = this._currentStep();
    if (current > 0) {
      const newStep = (current - 1) as StepIndex;
      this._currentStep.set(newStep);
      this.trimCompletedFromStep(newStep);
    }
  }

  reset(): void {
    this._personal.set(null);
    this._address.set(null);
    this._professional.set(null);
    this._currentStep.set(0);
    this._completedSteps.set(new Set());
  }

  private markCompleted(step: StepIndex): void {
    const next = new Set(this._completedSteps());
    next.add(step);
    this._completedSteps.set(next);
  }

  private trimCompletedFromStep(fromStep: StepIndex): void {
    const next = new Set<StepIndex>();
    for (const s of this._completedSteps()) {
      if (s < fromStep) {
        next.add(s);
      }
    }
    this._completedSteps.set(next);
  }
}
