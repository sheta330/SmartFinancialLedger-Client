import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import type { DynamicResponse } from '../../models/dynamic-response';

type DynamicFilter = DynamicResponse['metadata']['filters'][number];

@Component({
  selector: 'app-dynamic-filter-panel',
  standalone: true,
  imports: [],
  templateUrl: './dynamic-filter-panel.component.html',
})
export class DynamicFilterPanelComponent {
  @Input() filters: DynamicFilter[] = [];
  @Output() filtersApplied = new EventEmitter<Record<string, unknown>>();

  protected values: Record<string, unknown> = {};

  ngOnChanges(changes: SimpleChanges) {
    // Keep the filter values consistent with the latest metadata contract.
    if (changes['filters']) {
      this.values = {};
    }
  }

  protected setValue(filter: DynamicFilter, rawValue: string) {
    const v = rawValue?.toString() ?? '';

    if (v.trim() === '') {
      delete this.values[filter.param];
      return;
    }

    if (filter.type === 'number') {
      const num = Number(v);
      this.values[filter.param] = Number.isFinite(num) ? num : v;
      return;
    }

    // Keep date and text as raw strings (backend can coerce/parse).
    this.values[filter.param] = v;
  }

  protected apply() {
    this.filtersApplied.emit({ ...this.values });
  }

  protected clear() {
    this.values = {};
    this.filtersApplied.emit({});
  }
}

