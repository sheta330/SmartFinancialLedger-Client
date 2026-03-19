import { Component, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DynamicGridComponent } from './components/dynamic-grid/dynamic-grid.component';
import { AgentSearchBarComponent } from './components/agent-search-bar/agent-search-bar.component';
import { DynamicFilterPanelComponent } from './components/dynamic-filter-panel/dynamic-filter-panel.component';
import type { DynamicResponse } from './models/dynamic-response';
import { DYNAMIC_DATA_SERVICE, type DynamicDataService } from './services/dynamic-data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AgentSearchBarComponent, DynamicFilterPanelComponent, DynamicGridComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // Kept for compatibility with the default Angular placeholder HTML.
  // (The placeholder is visually hidden, but Angular still type-checks templates.)
  title = 'dynamic-admin-dashboard';

  private readonly dataService = inject(DYNAMIC_DATA_SERVICE) as DynamicDataService;

  readonly response = signal<DynamicResponse | null>(null);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly filters = signal<Record<string, unknown>>({});
  readonly lastPrompt = signal<string>('');

  constructor() {
    // Initial load so you can immediately see the DynamicGrid + formatting with mock data.
    this.lastPrompt.set('Sales & Collections');
    void this.load();
  }

  async onPrompt(prompt: string) {
    this.lastPrompt.set(prompt);
    await this.load();
  }

  onFiltersApplied(filters: Record<string, unknown>) {
    this.filters.set(filters);
    if (this.lastPrompt()) {
      void this.load();
    }
  }

  private async load() {
    const prompt = this.lastPrompt();
    if (!prompt) return;

    this.loading.set(true);
    this.error.set(null);

    try {
      const resp = await firstValueFrom(
        this.dataService.getDynamicResponse(prompt, this.filters()),
      );
      this.response.set(resp);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      this.error.set(message);
      this.response.set(null);
    } finally {
      this.loading.set(false);
    }
  }
}
