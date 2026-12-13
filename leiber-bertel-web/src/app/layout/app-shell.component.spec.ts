import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { AppShellComponent } from './app-shell.component';

@Component({
  standalone: true,
  imports: [AppShellComponent],
  template: `
    <app-shell>
      <header shellHeader>header</header>
      <p>content</p>
      <footer shellFooter>footer</footer>
    </app-shell>
  `,
})
class HostComponent {}

describe('AppShellComponent', () => {
  let shell: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideTranslateService()],
    });
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    shell = fixture.nativeElement.querySelector('app-shell');
  });

  it('starts with a skip link that targets main', () => {
    const first = shell.firstElementChild as HTMLAnchorElement;
    expect(first.classList).toContain('skip-link');
    expect(first.getAttribute('href')).toBe('#main');
    expect(shell.querySelector('main#main')).not.toBeNull();
  });

  it('projects header, content and footer in that order', () => {
    const order = Array.from(shell.children).map((el) => el.tagName);
    expect(order).toEqual(['A', 'HEADER', 'MAIN', 'FOOTER']);
    expect(shell.querySelector('main p')?.textContent).toBe('content');
  });
});
