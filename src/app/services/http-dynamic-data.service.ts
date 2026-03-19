import { Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import type { DynamicResponse } from '../models/dynamic-response';
import type { DynamicDataService, DynamicFilters } from './dynamic-data.service';

@Injectable()
export class HttpDynamicDataService implements DynamicDataService {
  // Adjust to your .NET endpoint route.
  private readonly endpointUrl = '7196/api/r/dynamic-report';

  constructor(private readonly http: HttpClient) {}

  getDynamicResponse(prompt: string, filters: DynamicFilters): Observable<DynamicResponse> {
    return this.http.post<DynamicResponse>(this.endpointUrl, { prompt, filters });
  }
}

