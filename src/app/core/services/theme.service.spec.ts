import { TestBed } from '@angular/core/testing';
import { ApplicationRef } from '@angular/core';
import { ThemeService } from './theme.service';

function flushEffects(): void {
  TestBed.inject(ApplicationRef).tick();
}

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    TestBed.configureTestingModule({});
  });

  it('toggle alterna entre light e dark', () => {
    const svc = TestBed.inject(ThemeService);
    const start = svc.theme();
    svc.toggle();
    expect(svc.theme()).not.toBe(start);
  });

  it('aplica classe "dark" no documentElement quando dark', () => {
    const svc = TestBed.inject(ThemeService);
    svc.set('dark');
    flushEffects();
    expect(document.documentElement.classList.contains('dark')).toBeTrue();
    svc.set('light');
    flushEffects();
    expect(document.documentElement.classList.contains('dark')).toBeFalse();
  });

  it('persiste em localStorage', () => {
    const svc = TestBed.inject(ThemeService);
    svc.set('dark');
    flushEffects();
    expect(localStorage.getItem('theme-preference')).toBe('dark');
  });
});
