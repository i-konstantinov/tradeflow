import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HealthResponse } from './health.models';

/**
 * Relative URL on purpose: in development the Angular dev server proxies `/health` to
 * FastAPI (see proxy.conf.json); in production NGINX does the same. The browser only ever
 * talks to one origin, so no CORS configuration is required.
 */
export const HEALTH_LIVE_URL = '/health/live';

@Injectable({ providedIn: 'root' })
export class HealthService {
  private readonly http = inject(HttpClient);

  checkLiveness(): Observable<HealthResponse> {
    return this.http.get<HealthResponse>(HEALTH_LIVE_URL);
  }
}
