import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RegistrationPageComponent } from './features/registration/pages/registration-page/registration-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RegistrationPageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<app-registration-page />',
})
export class App {}
