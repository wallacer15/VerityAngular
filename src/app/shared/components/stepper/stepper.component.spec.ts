import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepperComponent, StepDef } from './stepper.component';

const STEPS: StepDef[] = [
  { label: 'A', icon: 'user' },
  { label: 'B', icon: 'map-pin' },
  { label: 'C', icon: 'briefcase' },
  { label: 'D', icon: 'file-text' },
];

describe('StepperComponent', () => {
  let fixture: ComponentFixture<StepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [StepperComponent] }).compileComponents();
    fixture = TestBed.createComponent(StepperComponent);
  });

  it('renderiza todos os steps', () => {
    fixture.componentInstance.steps = STEPS;
    fixture.componentInstance.currentStep = 1;
    fixture.componentInstance.completedSteps = new Set([0]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('A');
    expect(fixture.nativeElement.textContent).toContain('D');
  });

  it('isCompleted retorna true para steps no Set', () => {
    fixture.componentInstance.steps = STEPS;
    fixture.componentInstance.completedSteps = new Set([0, 2]);
    expect(fixture.componentInstance.isCompleted(0)).toBeTrue();
    expect(fixture.componentInstance.isCompleted(1)).toBeFalse();
    expect(fixture.componentInstance.isCompleted(2)).toBeTrue();
  });
});
