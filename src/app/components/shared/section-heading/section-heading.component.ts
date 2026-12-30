import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  template: `
    <div class="section-heading">
      <h2
        class="display-title"
        [class.display-title--long]="sizeClass() === 'long'"
        [class.display-title--xlong]="sizeClass() === 'xlong'"
      >
        <span>{{ before() }}</span><span class="display-title__accent">{{ highlight() }}</span><span>{{ after() }}</span>
      </h2>
      <p class="display-subtitle">
        {{ subtitle() }}&nbsp;@if (subtitleAccent()) {<strong class="display-subtitle__accent">{{ subtitleAccent() }}</strong>}
      </p>
      @if (lead()) {
        <p class="section-lead">{{ lead() }}</p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  readonly before = input.required<string>();
  readonly highlight = input('');
  readonly after = input('');
  readonly subtitle = input.required<string>();
  readonly subtitleAccent = input('');
  readonly lead = input('');

  readonly sizeClass = computed(() => {
    const length = (this.before() + this.highlight() + this.after()).length;
    if (length > 10) {
      return 'xlong';
    }
    if (length > 7) {
      return 'long';
    }
    return 'default';
  });
}
