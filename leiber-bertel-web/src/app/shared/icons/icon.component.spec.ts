import { TestBed } from '@angular/core/testing';
import { IconComponent } from './icon.component';
import { ICONS } from './icons';

describe('IconComponent', () => {
  function render(inputs: Record<string, string>) {
    const fixture = TestBed.createComponent(IconComponent);
    for (const [key, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(key, value);
    }
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the path for the requested icon', () => {
    const host = render({ name: 'sun' });
    expect(host.querySelector('svg path')?.getAttribute('d')).toBe(ICONS.sun);
  });

  it('is hidden from assistive tech when decorative', () => {
    const host = render({ name: 'github' });
    expect(host.getAttribute('aria-hidden')).toBe('true');
    expect(host.getAttribute('role')).toBeNull();
  });

  it('exposes an accessible name when labelled', () => {
    const host = render({ name: 'github', label: 'GitHub' });
    expect(host.getAttribute('aria-hidden')).toBeNull();
    expect(host.getAttribute('role')).toBe('img');
    expect(host.getAttribute('aria-label')).toBe('GitHub');
  });
});
