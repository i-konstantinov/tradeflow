import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { BackendConnection } from './health.models';
import { HealthService } from './health.service';

const CHECKING: BackendConnection = { state: 'checking' };

@Component({
  selector: 'tf-connection-status',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './connection-status.html',
  styleUrl: './connection-status.scss',
})
export class ConnectionStatus {
  private readonly healthService = inject(HealthService);
  private readonly recheck$ = new Subject<void>();

  /**
   * RxJS handles the asynchronous part (HTTP + re-checks); `toSignal` exposes the latest
   * result as a Signal for the template. Conversion happens exactly once, at this boundary.
   *
   * `switchMap` is used because a new check makes the previous one irrelevant: clicking
   * "Check again" cancels an in-flight request instead of racing it.
   */
  protected readonly connection = toSignal(
    this.recheck$.pipe(
      startWith(undefined),
      switchMap(() =>
        this.healthService.checkLiveness().pipe(
          map((health): BackendConnection => ({ state: 'connected', health })),
          catchError((error: unknown) =>
            of<BackendConnection>({
              state: 'disconnected',
              reason: describeError(error),
            }),
          ),
          startWith(CHECKING),
        ),
      ),
    ),
    { initialValue: CHECKING },
  );

  protected recheck(): void {
    this.recheck$.next();
  }
}

function describeError(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    return error.status === 0
      ? 'Backend unreachable'
      : `Backend responded with HTTP ${error.status}`;
  }
  return 'Unexpected error';
}
