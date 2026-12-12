import { TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { useSpanish } from '../../testing/translate.testing';
import { HomePage } from './home.page';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage, TranslateModule.forRoot()],
    }).compileComponents();
  });

  it('renders exactly one H1 and never skips a heading level (AC-A4)', () => {
    useSpanish();
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;

    expect(el.querySelectorAll('h1').length).toBe(1);

    const levels = Array.from(el.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) => Number(h.tagName[1]));
    expect(levels[0]).toBe(1);
    levels.forEach((level, i) => {
      if (i > 0) expect(level - levels[i - 1]).withContext(`heading ${i}`).toBeLessThanOrEqual(1);
    });
  });

  it('points the hero "view work" link at the section on the language home page', () => {
    useSpanish();
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const hrefs = Array.from(fixture.nativeElement.querySelectorAll('a')).map((a) => (a as HTMLAnchorElement).getAttribute('href'));
    expect(hrefs).toContain('/es#portfolio');
  });
});
