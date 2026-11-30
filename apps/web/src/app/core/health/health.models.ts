/**
 * Mirrors the backend `HealthResponse` Pydantic schema.
 *
 * TEMPORARY: hand-written for the Phase 1 vertical slice only. From Phase 3 this type
 * comes from the OpenAPI-generated client in `libs/contracts`, so it is never duplicated.
 */
export interface HealthResponse {
  status: 'healthy';
  service: string;
  version: string;
}

/** UI-facing connection state. A discriminated union keeps impossible states unrepresentable. */
export type BackendConnection =
  | { state: 'checking' }
  | { state: 'connected'; health: HealthResponse }
  | { state: 'disconnected'; reason: string };
