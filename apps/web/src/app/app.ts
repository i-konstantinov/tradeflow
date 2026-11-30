import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConnectionStatus } from './core/health/connection-status';

@Component({
  selector: 'tf-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, ConnectionStatus],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
