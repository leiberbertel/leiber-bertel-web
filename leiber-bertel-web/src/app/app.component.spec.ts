import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { AppComponent } from './app.component';
import { I18nService } from './core/services/i18n.service';

@Component({ standalone: true, template: '' })
class BlankPage {}

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, TranslateModule.forRoot()],
      providers: [provideRouter([{ path: '**', component: BlankPage }])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('renders no heading of its own: the routed page owns the H1', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('h1').length).toBe(0);
  });

  it('points the header section links at the home of the language from a case page', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await firstValueFrom(TestBed.inject(I18nService).use('en'));
    await TestBed.inject(Router).navigateByUrl('/en/work/cgi-servicios-digitales');
    fixture.detectChanges();

    const hrefs = Array.from<HTMLAnchorElement>(
      fixture.nativeElement.querySelectorAll('app-nav .nav__link'),
    ).map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['/en#work', '/en#experience', '/en#stack', '/en#contact']);
  });
});
