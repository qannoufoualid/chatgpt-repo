import { Component, ContentChild, ElementRef, computed, input, signal } from '@angular/core';

type CardLevel = 0 | 1;

@Component({
  selector: 'app-card',
  standalone: true,
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  host: {
    class: 'app-card-container',
    '[class.app-card-container--level-0]': 'level() === 0',
    '[class.app-card-container--level-1]': 'level() === 1',
  },
})
export class CardComponent {
  readonly level = input<CardLevel>(0);
  readonly padBody = input(true);

  private readonly headerContentPresent = signal(false);

  readonly hasHeaderContent = computed(() => this.headerContentPresent());

  @ContentChild('[card-header]')
  set headerContent(content: ElementRef<HTMLElement> | undefined) {
    this.headerContentPresent.set(!!content);
  }
}
