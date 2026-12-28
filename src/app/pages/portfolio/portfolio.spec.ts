import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LanguageService } from '../../services/language';
import { ThemeService } from '../../services/theme.service';
import { Portfolio } from './portfolio';

describe('Portfolio', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Portfolio],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renderiza todas las secciones principales en español por defecto', () => {
    const fixture = TestBed.createComponent(Portfolio);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('#hero')).toBeTruthy();
    expect(el.querySelector('#about')).toBeTruthy();
    expect(el.querySelector('#experience')).toBeTruthy();
    expect(el.querySelector('#projects')).toBeTruthy();
    expect(el.querySelector('#technologies')).toBeTruthy();
    expect(el.querySelector('#education')).toBeTruthy();
    expect(el.querySelector('#contact')).toBeTruthy();

    const text = el.textContent ?? '';
    expect(text).toContain('Miguel Cesary');
    expect(text).toContain('MultiPuntos');
    expect(text).toContain('Círculo Rojo');
    expect(text).toContain('Coach Virtual con IA');
    expect(text).toContain('Consultora Polikratos');
  });

  it('cambia correctamente de idioma entre ES y EN', () => {
    const fixture = TestBed.createComponent(Portfolio);
    const lang = TestBed.inject(LanguageService);
    fixture.detectChanges();

    expect(lang.currentLang()).toBe('es');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Construyamos algo juntos.');

    lang.setLanguage('en');
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      "Let's build something together.",
    );
  });

  it('inicia en tema claro por defecto y permite alternar a modo oscuro', () => {
    const fixture = TestBed.createComponent(Portfolio);
    const theme = TestBed.inject(ThemeService);
    fixture.detectChanges();

    expect(theme.theme()).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    theme.toggle();
    fixture.detectChanges();

    expect(theme.theme()).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});
