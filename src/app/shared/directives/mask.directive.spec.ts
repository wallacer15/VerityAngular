import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MaskDirective } from './mask.directive';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, MaskDirective],
  template: `<input [formControl]="ctrl" appMask="cpf" />`,
})
class HostComponent {
  readonly ctrl = new FormControl('');
}

describe('MaskDirective', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('formata valor ao digitar', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = '52998224725';
    input.dispatchEvent(new Event('input'));
    expect(input.value).toBe('529.982.247-25');
    expect(fixture.componentInstance.ctrl.value).toBe('529.982.247-25');
  });

  it('formata valor inicial quando presente', async () => {
    @Component({
      standalone: true,
      imports: [ReactiveFormsModule, MaskDirective],
      template: `<input [formControl]="ctrl" appMask="cep" />`,
    })
    class WithInit {
      readonly ctrl = new FormControl('01001000');
    }
    const f = TestBed.createComponent(WithInit);
    f.detectChanges();
    const input: HTMLInputElement = f.nativeElement.querySelector('input');
    expect(input.value).toBe('01001-000');
  });
});
