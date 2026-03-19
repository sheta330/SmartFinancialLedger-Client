import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { DYNAMIC_DATA_SERVICE } from './services/dynamic-data.service';
import { HttpDynamicDataService } from './services/http-dynamic-data.service';
// import { MockDynamicDataService } from './services/mock-dynamic-data.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    { provide: DYNAMIC_DATA_SERVICE, useClass: HttpDynamicDataService },
  ],
};
