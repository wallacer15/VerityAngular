import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { IconComponent, IconName } from '../icon/icon.component';

export interface StepDef {
  label: string;
  icon: IconName;
}

@Component({
  selector: 'app-stepper',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="flex items-start justify-between gap-2" aria-label="Progresso do cadastro">
      @for (step of steps; track step.label; let i = $index) {
        <li
          class="flex flex-1 flex-col items-center gap-2 text-center"
          [attr.aria-current]="i === currentStep ? 'step' : null"
        >
          <div class="relative flex w-full items-center">
            @if (i > 0) {
              <span
                class="absolute right-1/2 top-1/2 h-px w-full -translate-y-1/2"
                [class.bg-brand-500]="isCompleted(i - 1) || isCompleted(i)"
                [class.bg-slate-200]="!isCompleted(i - 1) && !isCompleted(i)"
                [class.dark:bg-slate-700]="!isCompleted(i - 1) && !isCompleted(i)"
                aria-hidden="true"
              ></span>
            }
            <div
              class="relative z-10 mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 transition"
              [class.bg-brand-600]="isCompleted(i)"
              [class.border-brand-600]="isCompleted(i) || i === currentStep"
              [class.text-white]="isCompleted(i)"
              [class.bg-white]="!isCompleted(i)"
              [class.dark:bg-slate-900]="!isCompleted(i)"
              [class.text-brand-600]="!isCompleted(i) && i === currentStep"
              [class.text-slate-400]="!isCompleted(i) && i !== currentStep"
              [class.border-slate-200]="!isCompleted(i) && i !== currentStep"
              [class.dark:border-slate-700]="!isCompleted(i) && i !== currentStep"
              [class.ring-4]="i === currentStep && !isCompleted(i)"
              [class.ring-brand-100]="i === currentStep && !isCompleted(i)"
              [class.dark:ring-brand-900]="i === currentStep && !isCompleted(i)"
            >
              @if (isCompleted(i)) {
                <app-icon name="check" [size]="20" />
              } @else {
                <app-icon [name]="step.icon" [size]="20" />
              }
            </div>
          </div>
          <span
            class="text-xs font-medium sm:text-sm"
            [class.text-brand-700]="i === currentStep"
            [class.dark:text-brand-300]="i === currentStep"
            [class.text-slate-700]="isCompleted(i) && i !== currentStep"
            [class.dark:text-slate-300]="isCompleted(i) && i !== currentStep"
            [class.text-slate-400]="!isCompleted(i) && i !== currentStep"
            [class.dark:text-slate-500]="!isCompleted(i) && i !== currentStep"
          >
            {{ step.label }}
          </span>
        </li>
      }
    </ol>
  `,
})
export class StepperComponent {
  @Input({ required: true }) steps: StepDef[] = [];
  @Input({ required: true }) currentStep = 0;
  @Input({ required: true }) completedSteps: ReadonlySet<number> = new Set();

  isCompleted(index: number): boolean {
    return this.completedSteps.has(index);
  }
}
