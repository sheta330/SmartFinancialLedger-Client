import { InjectionToken } from '@angular/core';
import type { Observable } from 'rxjs';
import type { DynamicResponse } from '../models/dynamic-response';

export type DynamicFilters = Record<string, unknown>;

export interface DynamicDataService {
  getDynamicResponse(
    prompt: string,
    filters: DynamicFilters,
  ): Observable<DynamicResponse>;
}

export const DYNAMIC_DATA_SERVICE = new InjectionToken<DynamicDataService>(
  'DYNAMIC_DATA_SERVICE',
);

