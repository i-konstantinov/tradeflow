import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HealthResponse } from './health.models';
import { HEALTH_LIVE_URL, HealthService } from './health.service';

describe('HealthService', () => {
  let service: HealthService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(HealthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('requests the liveness endpoint through the same-origin proxy path', () => {
    const body: HealthResponse = {
      status: 'healthy',
      service: 'tradeflow-api',
      version: '0.1.0',
    };
    let received: HealthResponse | undefined;

    service.checkLiveness().subscribe((response) => (received = response));

    const request = http.expectOne(HEALTH_LIVE_URL);
    expect(request.request.method).toBe('GET');
    expect(HEALTH_LIVE_URL).toBe('/health/live');
    request.flush(body);

    expect(received).toEqual(body);
  });
});
