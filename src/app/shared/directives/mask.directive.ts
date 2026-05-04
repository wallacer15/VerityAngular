import { Directive, ElementRef, HostListener, Input, OnInit, inject } from '@angular/core';
import { NgControl } from '@angular/forms';
import { applyMask, MaskType } from '../utils/masks';

@Directive({
  selector: '[appMask]',
  standalone: true,
})
export class MaskDirective implements OnInit {
  @Input({ required: true }) appMask!: MaskType;

  private readonly host = inject(ElementRef<HTMLInputElement>);
  private readonly ngControl = inject(NgControl, { optional: true });

  ngOnInit(): void {
    const initial = this.host.nativeElement.value;
    if (initial) {
      this.write(applyMask(this.appMask, initial));
    }
  }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    const formatted = applyMask(this.appMask, value);
    this.write(formatted);
  }

  private write(value: string): void {
    const el = this.host.nativeElement;
    el.value = value;
    if (this.ngControl?.control) {
      this.ngControl.control.setValue(value, { emitEvent: false, emitModelToViewChange: false });
    }
  }
}
