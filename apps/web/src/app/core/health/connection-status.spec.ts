import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConnectionStatus } from './connection-status';
import { HEALTH_LIVE_URL } from './health.service';

describe('ConnectionStatus', () => {
  let fixture: ComponentFixture<ConnectionStatus>;
  let http: HttpTestingController;

  const text = (): string =>
    (fixture.nativeElement as HTMLElement).textContent?.replace(/\s+/g, ' ') ??
    '';
  const query = <T extends Element>(selector: string): T => {
    const element = (fixture.nativeElement as HTMLElement).querySelector<T>(
      selector,
    );
    if (!element) throw new Error(`Element not found: ${selector}`);
    return element;
  };
  const status = (): HTMLElement => query<HTMLElement>('[role="status"]');
  const button = (): HTMLButtonElement => query<HTMLButtonElement>('button');

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ConnectionStatus],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ConnectionStatus);
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  it('shows a checking state while the request is in flight', () => {
    expect(status().dataset['state']).toBe('checking');
    expect(text()).toContain('Checking backend');
    expect(button().disabled).toBe(true);
    http.expectOne(HEALTH_LIVE_URL);
  });

  it('shows connected with service name and version when the backend is healthy', async () => {
    http
      .expectOne(HEALTH_LIVE_URL)
      .flush({ status: 'healthy', service: 'tradeflow-api', version: '0.1.0' });
    await fixture.whenStable();

    expect(status().dataset['state']).toBe('connected');
    expect(text()).toContain('Backend connected');
    expect(text()).toContain('tradeflow-api v0.1.0');
  });

  it('shows disconnected when the backend cannot be reached', async () => {
    http
      .expectOne(HEALTH_LIVE_URL)
      .error(new ProgressEvent('error'), { status: 0 });
    await fixture.whenStable();

    expect(status().dataset['state']).toBe('disconnected');
    expect(text()).toContain('Backend disconnected');
    expect(text()).toContain('Backend unreachable');
  });

  it('reports the HTTP status when the backend answers with an error', async () => {
    http
      .expectOne(HEALTH_LIVE_URL)
      .flush('proxy error', { status: 504, statusText: 'Gateway Timeout' });
    await fixture.whenStable();

    expect(text()).toContain('Backend responded with HTTP 504');
  });

  it('re-checks when the user clicks "Check again"', async () => {
    http
      .expectOne(HEALTH_LIVE_URL)
      .error(new ProgressEvent('error'), { status: 0 });
    await fixture.whenStable();

    button().click();
    await fixture.whenStable();
    expect(status().dataset['state']).toBe('checking');

    http
      .expectOne(HEALTH_LIVE_URL)
      .flush({ status: 'healthy', service: 'tradeflow-api', version: '0.1.0' });
    await fixture.whenStable();
    expect(status().dataset['state']).toBe('connected');
  });
});
