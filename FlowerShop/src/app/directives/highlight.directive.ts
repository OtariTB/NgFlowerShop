import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  @Input() appHighlight = '';
  @Input() highlightScale = '1.02';

  private defaultTransform = '';

  constructor(private el: ElementRef) {
    this.defaultTransform = this.el.nativeElement.style.transform || '';
    this.el.nativeElement.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight(this.appHighlight || 'rgba(216, 180, 254, 0.1)');
    this.el.nativeElement.style.transform = `scale(${this.highlightScale})`;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('');
    this.el.nativeElement.style.transform = this.defaultTransform;
  }

  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }
}


