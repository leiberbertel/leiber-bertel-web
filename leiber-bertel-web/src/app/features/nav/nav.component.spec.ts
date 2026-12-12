import { TestBed } from '@angular/core/testing';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { NavComponent } from './nav.component';

describe('NavComponent theme toggle', () => {
  function toggle(dark: boolean) {
    const fixture = TestBed.createComponent(NavComponent);
    fixture.componentRef.setInput('dark', dark);
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('#theme-button') as HTMLButtonElement;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NavComponent],
      providers: [provideTestTranslations()],
    });
    useSpanish();
  });

  it('keeps a constant label and reflects the theme with aria-pressed', () => {
    const light = toggle(false);
    expect(light.textContent!.trim()).toBe('Tema oscuro');
    expect(light.getAttribute('aria-pressed')).toBe('false');

    const dark = toggle(true);
    expect(dark.textContent!.trim()).toBe('Tema oscuro');
    expect(dark.getAttribute('aria-pressed')).toBe('true');
  });
});
