import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** The frame of all pages around the account: logo, white card and legal links. */
@Component({
  imports: [RouterLink],
  selector: 'app-auth-layout',
  styleUrl: './auth-layout.scss',
  templateUrl: './auth-layout.html',
})
export class AuthLayout {}
