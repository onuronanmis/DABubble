import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** The heading of an account page with an optional back arrow and an optional text below. */
@Component({
  imports: [RouterLink],
  selector: 'app-auth-title',
  styleUrl: './auth-title.scss',
  templateUrl: './auth-title.html',
})
export class AuthTitle {
  readonly heading = input.required<string>();
  /** The route that the back arrow opens. Without a route there is no arrow. */
  readonly backRoute = input('');
}
