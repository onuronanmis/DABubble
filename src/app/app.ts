import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** The root component that shows the page of the active route. */
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
