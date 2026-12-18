import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

export type RevealEffect = 'up' | 'down' | 'left' | 'right' | 'zoom' | 'blur' | 'spread';

/**
 * Adds `is-visible` when the element scrolls into view.
 * Usage: <div appReveal="zoom" [revealDelay]="200"></div>
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  @Input('appReveal') effect: RevealEffect | '' = 'up';
  @Input() revealDelay = 0;
  /** Re-hide when the element leaves the viewport so it animates again. */
  @Input() revealRepeat = false;

  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('reveal', `r-${this.effect || 'up'}`);
    node.style.setProperty('--reveal-delay', `${this.revealDelay}ms`);

    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-visible');
            if (!this.revealRepeat) this.observer?.unobserve(node);
          } else if (this.revealRepeat) {
            node.classList.remove('is-visible');
          }
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
