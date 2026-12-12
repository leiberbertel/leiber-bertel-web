import { TestBed } from '@angular/core/testing';
import { CONTENT_ES } from '../../content/content.es';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { TeachingComponent } from './teaching.component';

describe('TeachingComponent', () => {
  let el: HTMLElement;

  const clean = (node: Element | null) => node?.textContent?.replace(/\s+/g, ' ').trim();

  function render(entries = CONTENT_ES.teaching) {
    const fixture = TestBed.createComponent(TeachingComponent);
    fixture.componentRef.setInput('entries', entries);
    fixture.detectChanges();
    el = fixture.nativeElement;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TeachingComponent],
      providers: [provideTestTranslations()],
    });
    useSpanish();
  });

  it('has a section H2 and one H3 per entry, and no H1', () => {
    render();
    expect(el.querySelectorAll('h1').length).toBe(0);
    expect(clean(el.querySelector('h2'))).toBe('Docencia y comunidad');
    expect(Array.from(el.querySelectorAll('h3')).map(clean)).toEqual(CONTENT_ES.teaching.map((t) => t.title));
  });

  it('renders organization, period and description from content', () => {
    render();
    const [first] = CONTENT_ES.teaching;
    expect(clean(el.querySelector('.where'))).toBe(`${first.organization} · ${first.period}`);
    expect(clean(el.querySelector('.description'))).toBe(first.description);
  });

  it('omits the period when content has none', () => {
    render([{ ...CONTENT_ES.teaching[0], period: null }]);
    expect(clean(el.querySelector('.where'))).toBe(CONTENT_ES.teaching[0].organization);
  });
});
