import { Component, output } from '@angular/core';

const LAST_ANIMATION = 'intro-fade-out';

/** Shows the logo on a purple background and moves it to its place in the header. */
@Component({
  host: {
    'aria-hidden': 'true',
    '(animationend)': 'finishIntro($event)',
  },
  selector: 'app-login-intro',
  styleUrl: './login-intro.scss',
  templateUrl: './login-intro.html',
})
export class LoginIntro {
  /** Emits after the last animation, so the intro can be removed. */
  readonly finished = output<void>();

  /**
   * Reports the end of the intro.
   * @param event The end of one of the animations.
   */
  protected finishIntro(event: AnimationEvent): void {
    if (event.animationName.endsWith(LAST_ANIMATION)) this.finished.emit();
  }
}
