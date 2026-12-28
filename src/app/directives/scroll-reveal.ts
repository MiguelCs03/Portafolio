import { Directive, ElementRef, Input, OnDestroy, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true,
})
export class ScrollReveal implements OnInit, OnDestroy {
  private observer: IntersectionObserver | null = null;
  private revealTimeout: ReturnType<typeof setTimeout> | null = null;
  private revealed = false;

  @Input() revealDelay = 0;

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const node = this.el.nativeElement;

    // If element is already near/above the viewport on load, keep it visible immediately
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      this.revealed = true;
      return;
    }

    this.renderer.setStyle(node, 'opacity', '0');
    this.renderer.setStyle(node, 'transform', 'translateY(14px)');
    this.renderer.setStyle(
      node,
      'transition',
      'opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
    );

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            this.reveal();
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px 80px 0px',
      },
    );

    this.observer.observe(node);
  }

  private reveal(): void {
    if (this.revealed) return;
    this.revealed = true;
    const node = this.el.nativeElement;
    const delay = Math.min(this.revealDelay, 120);

    const apply = () => {
      this.renderer.setStyle(node, 'opacity', '1');
      this.renderer.setStyle(node, 'transform', 'translateY(0)');
    };

    if (delay > 0) {
      this.revealTimeout = setTimeout(apply, delay);
    } else {
      apply();
    }

    this.observer?.unobserve(node);
  }

  ngOnDestroy(): void {
    if (this.revealTimeout) {
      clearTimeout(this.revealTimeout);
    }
    this.observer?.disconnect();
  }
}
