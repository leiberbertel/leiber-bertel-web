import { TestBed } from '@angular/core/testing';
import { CONTENT_ES } from '../../content/content.es';
import { provideTestTranslations, useSpanish } from '../../testing/translate.testing';
import { ExperienceComponent } from './experience.component';

describe('ExperienceComponent', () => {
  let el: HTMLElement;

  const clean = (node: Element | null) => node?.textContent?.replace(/\s+/g, ' ').trim();

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ExperienceComponent],
      providers: [provideTestTranslations()],
    });
    useSpanish();
    const fixture = TestBed.createComponent(ExperienceComponent);
    fixture.componentRef.setInput('entries', CONTENT_ES.experience);
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  it('has a section H2 and one H3 per job, and no H1', () => {
    expect(el.querySelectorAll('h1').length).toBe(0);
    expect(clean(el.querySelector('h2'))).toBe('Experiencia');
    const companies = Array.from(el.querySelectorAll('h3')).map(clean);
    expect(companies).toEqual(CONTENT_ES.experience.map((e) => e.company));
  });

  it('renders role, summary and every highlight from content', () => {
    const jobs = el.querySelectorAll('.job');
    CONTENT_ES.experience.forEach((entry, i) => {
      expect(clean(jobs[i].querySelector('.role'))).toBe(entry.role);
      expect(clean(jobs[i].querySelector('.summary'))).toBe(entry.summary);
      const items = Array.from(jobs[i].querySelectorAll('.highlights li')).map(clean);
      expect(items).toEqual([...entry.highlights]);
    });
  });

  it('formats dates, with "actualidad" for current jobs', () => {
    const [bizagi, quipux] = Array.from(el.querySelectorAll('.when')).map(clean);
    expect(bizagi).toBe('nov. 2026 – actualidad');
    expect(quipux).toBe('dic. 2023 – oct. 2026');
    expect(el.querySelector('.when time')?.getAttribute('datetime')).toBe('2026-11');
  });

  it('shows the location only when content has one', () => {
    const jobs = el.querySelectorAll('.job');
    CONTENT_ES.experience.forEach((entry, i) => {
      expect(clean(jobs[i].querySelector('.where')) ?? null).toBe(entry.location ?? null);
    });
  });

  it('draws no percentage bars', () => {
    expect(el.querySelector('progress, meter, [role="progressbar"]')).toBeNull();
  });
});
