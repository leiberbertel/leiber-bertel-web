import { TestBed } from '@angular/core/testing';
import { CONTENT_ES } from '../../content/content.es';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { StackComponent } from './stack.component';

describe('StackComponent', () => {
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [StackComponent],
      providers: [provideTestTranslations()],
    });
    useSpanish();
    const fixture = TestBed.createComponent(StackComponent);
    fixture.componentRef.setInput('groups', CONTENT_ES.stack);
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  it('has a section H2 and one H3 per domain, and no H1', () => {
    expect(el.querySelectorAll('h1').length).toBe(0);
    expect(el.querySelector('h2')?.textContent?.trim()).toBe('Stack');
    const domains = Array.from(el.querySelectorAll('h3')).map((h) => h.textContent?.trim());
    expect(domains).toEqual(CONTENT_ES.stack.map((g) => g.domain));
  });

  it('renders every technology of each group as a chip', () => {
    const groups = el.querySelectorAll('.groups > li');
    CONTENT_ES.stack.forEach((group, i) => {
      const chips = Array.from(groups[i].querySelectorAll('.chips li')).map((li) => li.textContent?.trim());
      expect(chips).toEqual([...group.items]);
    });
  });

  it('shows no percentages or bars', () => {
    expect(el.textContent).not.toContain('%');
    expect(el.querySelector('progress, meter, [role="progressbar"]')).toBeNull();
  });
});
